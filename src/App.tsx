import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Registro from "./components/registro"
import Login from "./components/login"
import Inicio from "./components/inicio"
import './index.css'

export default function App(){
  return(
    <Router>
      <Routes>
        <Route path="/registro" element={<Registro />} />
        <Route path="/" element={<Login />} />
        <Route path="/inicio" element={<Inicio />} />
      </Routes>
    </Router>
  )
}
