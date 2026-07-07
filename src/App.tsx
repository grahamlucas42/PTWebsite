import { BrowserRouter, Route, Routes } from "react-router-dom";
import Nav from "./components/Nav/Nav";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Train from "./components/Train/Train";

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <main style={{ paddingTop: "88px" }}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/training' element={<Train />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
