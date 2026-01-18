import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { useAuth } from "../../auth/AuthContext";
import "../styles/layout.css";

const Layout = ({ children }) => {
  const { user } = useAuth();

  // Don't show layout on login page
  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="app-layout">
      <Navbar />
      <div className="layout-container">
        <Sidebar />
        <main className="main-content">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
