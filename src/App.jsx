import { useState,useEffect } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import './App.css'
import Home from './Home'
import MovieDetail from './MovieDetail'
import NavBar from "./NavBar";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/details"/> */}
          <Route  path="movie/:id" element={<MovieDetail />}></Route >
        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
