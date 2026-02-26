import React from "react";
import Home from "./home/Home";
import { Routes, Route } from "react-router-dom";
import Courses from "./courses/Courses";
import Signup from "./Components/Signup";
import Contact from "./Components/contact/Contact";
import About from "./Components/about/About";

function App() {
  return(
    <>
      <div className="dark:bg-slate-900 dark:text-white">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/course" element={<Courses/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/about" element={<About/>} />

      </Routes>
      </div>
    </>
    );
}

export default App;




