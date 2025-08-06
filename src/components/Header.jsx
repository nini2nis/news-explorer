import "../styles/Header.css";

import Navigation from "./Navigation";
import SearchForm from "./SearchForm";

function Header() {
  return (
    <div className="header">
      <Navigation />
      <SearchForm />
    </div>
  );
}

export default Header;
