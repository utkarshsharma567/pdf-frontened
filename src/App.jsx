
import React, { useState } from "react";
import Navbar from './components/Navbar'
 import Home from './components/Home'
import Footer from "./components/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? "bg-gray-800 text-white min-h-screen" : "bg-white text-gray-700 min-h-screen"}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Home darkMode={darkMode} />
      <Footer darkMode={darkMode}/>
    </div>
  );
}

export default App;


