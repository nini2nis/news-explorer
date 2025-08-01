import "../styles/App.css";

import Header from "./Header";
import SearchForm from "./SearchForm";
import About from "./About";
import Footer from "./Footer";

function App() {
  return (
    <div className="App">
      <Header></Header>
      <SearchForm></SearchForm>
      <About></About>
      <Footer></Footer>
    </div>
  );
}

export default App;
