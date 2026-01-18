import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./auth/AuthContext";
import "./styles/global.css";

const App = () => {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
};

export default App;

