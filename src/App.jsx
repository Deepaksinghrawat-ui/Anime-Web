import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Navbar from "./Navbar";
import Manga from "./Manga";
import News from "./News";
import Community from "./Community";

import Categories from "./Categories";
import AnimePage from "./AnimePage";
import LoginPage from "./Login";
import SignupPage from "./Signup";



function App() {
  return (
    <Router>
      <Navbar  />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/manga" element={<Manga />} />
        <Route path="/news" element={<News />} />
        <Route path="/community" element={<Community />} />
        <Route path="/categories" element={<Categories />} /> 
        <Route path="/animepage" element={<AnimePage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/signup" element={<SignupPage/>}/>
   
      </Routes>
    </Router>
  );
}

export default App;