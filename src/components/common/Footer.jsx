import "../styles/footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {currentYear} Hospital Management System. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
