import { useState, useEffect } from "react";
import KycManagement from "./KycManagement";
import AddMoney from "./AddMoney";
import AdminSupportPage from "./AdminSupport";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

import Withraw from "./Withraw";
import DashboardData from "./DashboardData";
// import AddBonus from "./AddBonus";
import AdminContact from "./AdminContact";

export default function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();

  // Load the last active page from localStorage or default to "kyc"
  const [activePage, setActivePage] = useState(
    localStorage.getItem("activePage") || "kyc"
  );

  // Whenever activePage changes, save it to localStorage
  useEffect(() => {
    localStorage.setItem("activePage", activePage);
  }, [activePage]);

  const renderContent = () => {
    switch (activePage) {
      case "kyc":
        return <KycManagement />;
      case "addmoney":
        return <AddMoney />;

          case "withraw":
        return <Withraw />;

      case "support":
        return <AdminSupportPage />;

    

             case "dashboard":
          return <DashboardData/>

          //    case "addbonus":
          // return <AddBonus/>

            case "contact":
          return <AdminContact/>

           
      default:
        return <p>Select a page from the sidebar</p>;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
    <Header/>
 
    <div className="dashboard-container">
    
    
      <aside className="sidebar">
        <h2 className="sidebar-title">Admin</h2>

        <div className="sidebar-buttons">

          <button
            className={activePage === "dashboard" ? "active" : ""}
            onClick={() => setActivePage("dashboard")}
          >
            DashBoard
          </button>

             <button
            className={activePage === "contact" ? "active" : ""}
            onClick={() => setActivePage("contact")}
          >
            User Queries
          </button>

          <button
            className={activePage === "kyc" ? "active" : ""}
            onClick={() => setActivePage("kyc")}
          >
            KYC Management
          </button>

          <button
            className={activePage === "addmoney" ? "active" : ""}
            onClick={() => setActivePage("addmoney")}
          >
            Deposit
          </button>

            <button
            className={activePage === "withraw" ? "active" : ""}
            onClick={() => setActivePage("withraw")}
          >
            Withraw
          </button>



          {/* <button
            className={activePage === "addbonus" ? "active" : ""}
            onClick={() => setActivePage("addbonus")}
          >
            Add Bonus
          </button> */}


         

          <button
            className={activePage === "support" ? "active" : ""}
            onClick={() => setActivePage("support")}
          >
            Support
          </button>

          {/* Logout button */}
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">{renderContent()}</main>
    </div>
    </>
  );
}
