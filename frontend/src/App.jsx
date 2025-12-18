import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./components/Login";
// import Signup from "./components/Signup";
import Gallery from "./components/Gallery";
import AddTip from "./components/AddTip";
import Home from "../src/components/pages/home";
import Login from "../src/components/pages/Login";
import Signup from "../src/components/pages/Signup";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Gallery" element={<Gallery />} />
        <Route path="/add" element={<AddTip />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/tips" element={<Gallery />} />
        <Route path="/add-tip" element={<AddTip />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
