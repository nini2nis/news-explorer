import "../styles/Navigation.css";

function Navigation() {
  return (
    <div className="nav">
      <div className="nav-title">News Explorer</div>
      <div className="nav-buttons">
        <button className="nav-home">Home</button>
        <button className="nav-login">Sign in</button>
      </div>
    </div>
  );
}

export default Navigation;
