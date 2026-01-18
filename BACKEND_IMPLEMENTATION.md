# Backend Implementation Guide

## Python Backend Example (FastAPI)

```python
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from typing import Optional, List

router = APIRouter(prefix="/appointments", tags=["appointments"])

class AppointmentUpdate(BaseModel):
    appointment_date: Optional[str] = None   # YYYY-MM-DD
    status: Optional[str] = None              # BOOKED / COMPLETED / CANCELLED
    prescription: Optional[List[str]] = None
    note: Optional[str] = None

class AppointmentResponse(BaseModel):
    id: str
    doctor_id: str
    patient_id: str
    appointment_date: str
    token_number: int
    status: str
    prescription: Optional[List[str]] = None
    note: Optional[str] = None

# Database model example (Pydantic/SQLAlchemy)
# class Appointment(Base):
#     id: int
#     doctor_id: int
#     patient_id: int
#     appointment_date: str
#     token_number: int
#     status: str  # Default: "scheduled"
#     prescription: List[str]  # JSON field
#     note: str  # Optional text
#     created_at: datetime
#     updated_at: datetime

@router.put("/{appointment_id}", response_model=AppointmentResponse)
async def update_appointment(
    appointment_id: str,
    update_data: AppointmentUpdate,
    current_user: dict = Depends(get_current_user)  # Validate token
):
    """
    Update appointment with prescription, note, and status
    
    Frontend sends:
    {
        "status": "completed",
        "prescription": ["Aspirin 100mg", "Paracetamol 500mg"],
        "note": "Patient feeling better"
    }
    """
    
    try:
        # Get appointment from database
        appointment = db.query(Appointment).filter(
            Appointment.id == appointment_id
        ).first()
        
        if not appointment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Appointment not found"
            )
        
        # Verify doctor owns this appointment or is admin
        if current_user["role"] != "admin" and appointment.doctor_id != current_user["user_id"]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to update this appointment"
            )
        
        # Update fields if provided
        if update_data.status is not None:
            # Validate status
            valid_statuses = ["scheduled", "completed", "cancelled"]
            if update_data.status not in valid_statuses:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Invalid status. Must be one of {valid_statuses}"
                )
            appointment.status = update_data.status
        
        if update_data.prescription is not None:
            # Store as JSON array
            appointment.prescription = update_data.prescription
        
        if update_data.note is not None:
            appointment.note = update_data.note
        
        # Save to database
        db.commit()
        db.refresh(appointment)
        
        # Return updated appointment
        return {
            "id": str(appointment.id),
            "doctor_id": str(appointment.doctor_id),
            "patient_id": str(appointment.patient_id),
            "appointment_date": appointment.appointment_date,
            "token_number": appointment.token_number,
            "status": appointment.status,
            "prescription": appointment.prescription,
            "note": appointment.note
        }
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )


# Also make sure you have the other endpoints:

@router.get("/{appointment_id}", response_model=AppointmentResponse)
async def get_appointment(appointment_id: str):
    """Get single appointment with all details"""
    appointment = db.query(Appointment).filter(
        Appointment.id == appointment_id
    ).first()
    
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    return appointment

@router.get("/doctor/{doctor_id}", response_model=List[AppointmentResponse])
async def get_doctor_appointments(doctor_id: str):
    """Get all appointments for a doctor"""
    appointments = db.query(Appointment).filter(
        Appointment.doctor_id == doctor_id
    ).all()
    
    return appointments

@router.get("/", response_model=List[AppointmentResponse])
async def get_all_appointments():
    """Get all appointments (admin only)"""
    appointments = db.query(Appointment).all()
    return appointments
```

---

## Important Points

### 1. **Validation**
- Status must be one of: `scheduled`, `completed`, `cancelled`
- Prescription should be stored as JSON array
- Note should be text (optional)

### 2. **Authorization**
- Only the doctor who has the appointment can update it
- Or system admin can update any appointment
- Verify using the authentication token

### 3. **Database Fields**
- Add these to your Appointment model:
  - `prescription: List[str]` (JSON field)
  - `note: Optional[str]` (Text field)
  - `status: str` (Default: "scheduled")

### 4. **Response Format**
Must always return complete appointment object with all fields including the ones being updated

### 5. **Error Handling**
- 404: Appointment not found
- 403: User not authorized
- 400: Invalid status value
- 500: Server error

---

## SQLAlchemy Example

```python
from sqlalchemy import Column, Integer, String, DateTime, JSON, Text
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class Appointment(Base):
    __tablename__ = "appointments"
    
    id = Column(Integer, primary_key=True, index=True)
    doctor_id = Column(Integer, index=True, nullable=False)
    patient_id = Column(Integer, index=True, nullable=False)
    appointment_date = Column(String, nullable=False)  # YYYY-MM-DD
    appointment_time = Column(String, nullable=True)   # HH:MM
    token_number = Column(Integer, nullable=False)
    status = Column(String, default="scheduled")  # scheduled/completed/cancelled
    prescription = Column(JSON, nullable=True)  # List of strings
    note = Column(Text, nullable=True)  # Optional text note
    hospital_id = Column(Integer, index=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
```

---

## Testing with cURL

```bash
# Update appointment with all fields
curl -X PUT http://localhost:8000/appointments/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "status": "completed",
    "prescription": ["Aspirin 100mg", "Paracetamol 500mg"],
    "note": "Patient feeling better. Follow up needed."
  }'

# Update only status
curl -X PUT http://localhost:8000/appointments/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "status": "completed"
  }'

# Update only prescription
curl -X PUT http://localhost:8000/appointments/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "prescription": ["Ibuprofen 200mg"]
  }'
```

---

## Testing with Postman

1. **Method**: PUT
2. **URL**: `http://localhost:8000/appointments/{appointmentId}`
3. **Headers**:
   - `Content-Type: application/json`
   - `Authorization: Bearer {token}`
4. **Body** (JSON):
```json
{
  "status": "completed",
  "prescription": ["Aspirin 100mg", "Paracetamol 500mg"],
  "note": "Patient feeling better"
}
```

---

## Expected Response

```json
{
  "id": "1",
  "doctor_id": "5",
  "patient_id": "12",
  "appointment_date": "2026-01-20",
  "token_number": 3,
  "status": "completed",
  "prescription": [
    "Aspirin 100mg",
    "Paracetamol 500mg"
  ],
  "note": "Patient feeling better"
}
```

---

## Migration Script (if using existing database)

```sql
-- For PostgreSQL
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS prescription JSON DEFAULT '[]';
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS note TEXT;
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS status VARCHAR DEFAULT 'scheduled';

-- For MySQL
ALTER TABLE appointments ADD COLUMN prescription JSON DEFAULT '[]' AFTER token_number;
ALTER TABLE appointments ADD COLUMN note LONGTEXT AFTER prescription;
ALTER TABLE appointments ADD COLUMN status VARCHAR(50) DEFAULT 'scheduled' AFTER note;
```

---

## That's it! 🎉

Your backend endpoint is ready when you:
1. ✅ Add the PUT endpoint
2. ✅ Add prescription and note fields to appointment model
3. ✅ Implement proper validation
4. ✅ Handle authorization checks
5. ✅ Return complete appointment object
