import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { Content } from "./components/Content.jsx";
import ContentClass from "./components/ContentClass.jsx";

function App() {
  const [count, setCount] = useState(0);
  let name = "Welcome to ReactJS by ";

  return (
    <div className="app">
      <header>
        <Header name={name + " Function Component "} />
      </header>
      <Content content={name} />
      {/* <ContentClass contents={name + "Main Content"} /> */}
      <footer>
        <Footer name={name + " Class Component "} />
      </footer>
    </div>
  );
}

export default App;
