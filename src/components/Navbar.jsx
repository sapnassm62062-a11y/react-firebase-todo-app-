import "../styles/Navbar.css";

function Navbar({ email }) {
  return (
    <div className="navbar">

      <div>
        <h1>Dashboard</h1>
        <p>Manage your daily tasks easily</p>
      </div>

      <div className="user-box">

        <div className="avatar">
          {email?.charAt(0).toUpperCase()}
        </div>

        <div>

          <h4>Welcome</h4>

          <span>{email}</span>

        </div>

      </div>

    </div>
  );
}

export default Navbar;