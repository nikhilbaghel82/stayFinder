import { BrowserRouter, Routes, Route } from "react-router-dom"
import StayFinder from "./StayFinder"
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StayFinder />} />
        <Route path="/hotels" element={<StayFinder />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App