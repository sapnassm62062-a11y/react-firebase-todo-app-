import "../styles/Sidebar.css";

function Sidebar({ logout }) {
  return (
    <div className="sidebar">

      <div className="logo">
        Todo<span>App</span>
      </div>

      <ul className="menu">

        <li className="active">
          🏠 Dashboard
        </li>

        <li>
          📋 All Tasks
        </li>

        <li>
          ✅ Completed
        </li>

        <li>
          ⏳ Pending
        </li>

      </ul>

      <div className="bottom">

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Sidebar;