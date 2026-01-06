import { Link } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Master from "./components/Master";
import Contact from "./components/Contact"; // path to your Contact.jsx
import Home from "./components/Home";       // optional
import About from "./components/About";     // optional

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Master />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
