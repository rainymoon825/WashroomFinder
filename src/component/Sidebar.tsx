import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

interface MenuItem {
  label: string;
  path: string;
}

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems: MenuItem[] = [
    { label: "Map", path: "/map"},
    { label: "Leaderboard", path: "/leaderboard"},
    { label: "Profile", path: "/profile"},
  ];

  const handleItemClick = (item: MenuItem) => {
    navigate(item.path);
  };

  return (
    <div className="sidebar-container">
      <div className="sidebar-header">
        <span className="sidebar-title">Washroom Finder</span>
      </div>
      
      <div className="sidebar-menu">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => handleItemClick(item)}
          >
            <span className="item-label">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
