import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RocketLaunch from "./components/RocketLaunch.jsx";
import GalaxyTheme from "./components/GalaxyTheme.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RocketLaunch />} />
        <Route path="/galaxy" element={<GalaxyTheme />} />
      </Routes>
    </Router>
  );
}

export default App;
