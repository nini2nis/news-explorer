import "../styles/SearchForm.css";

function SearchForm() {
  return (
    <div className="search-form">
      <h1 className="search-title">What&apos;s going on in the world?</h1>
      <h2 className="search-subtitle">
        Find the latest news on any topic and save them in your personal account
      </h2>
      <form className="search-bar">
        <input type="text" className="search-input" placeholder="Enter topic" />
        <button className="search-button">Search</button>
      </form>
    </div>
  );
}

export default SearchForm;
