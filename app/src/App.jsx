import React, {useState, useEffect} from "react";
import { Route, Routes } from "react-router-dom";
import { BrowserRouter as Router } from "react-router-dom";
import Navigationbar from "./Navigationbar";
import Home from "./Home";
import Formhandler from "./Formhandler";

function App() {

  return (
    <div className="app">
      <h1 className="header">React-Flask Example</h1>
      <Router>
      <Navigationbar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/formhandler" element={<Formhandler />}></Route>
        </Routes>
      </Router>
    </div>
  )};


export default App;
