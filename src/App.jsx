import React from "react"
import { BrowserRouter , Routes, Route, Link } from "react-router-dom"
import Bollywood from "./Components/Bollywood"
import Fitness from "./Components/Fitness"
import Food from "./Components/Food"
import Hollywood from "./Components/Hollywood"
import Home from "./Components/Home"
import "./App.css"

const App = () => {
  return (
    <div>
    <BrowserRouter>
    <Link to="/">Home</Link>
    <Link to="/bollywood">Bollywood</Link>
    <Link to="/hollywood">Hollywood</Link>
   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bollywood" element={<Bollywood />} />
        <Route path="/hollywood" element={<Hollywood />} />
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
