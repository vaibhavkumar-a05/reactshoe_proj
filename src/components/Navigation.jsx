const Navigation = ({ theme, setTheme }) => {
  return (
    <nav className="container">
      <div className="logo">
        <img src="/images/brand_logo.png" alt="logo" />
      </div>
      <ul>
        <li><a href="#" className="btn btn-primary">Menu</a></li>
        <li><a href="#" className="btn btn-primary">Location</a></li>
        <li><a href="#" className="btn btn-primary">About</a></li>
        <li><a href="#" className="btn btn-primary">Contact</a></li>
        <li>
          <button 
            onClick={() => setTheme(theme === "light" ? "dark" : "light")} 
            className="btn btn-warning"
          >
            Toggle Theme
          </button>
        </li>
      </ul>
      <button className="btn btn-danger">Login</button>
    </nav>
  );
};

export default Navigation;
