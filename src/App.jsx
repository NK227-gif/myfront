
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SignUp from "./pages/Signup";

function App() {
  const [user, setUser] = useState(null); // store signed up user

  return (
    <div className="text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<SignUp setUser={setUser} />} />
      </Routes>
    </div>
  );
}

export default App;
