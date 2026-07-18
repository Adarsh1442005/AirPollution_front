import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import Home from "./home"
import Metrics from "./Metric"
import Google from "./serv"
import ProtectedRoute from "./ProtectedRoute";


function App() {
  return (
    <Router>
       <Routes>
        <Route path="/" element={<Google />} />
        <Route path="/home" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
       
        <Route path="/metrics" element={<ProtectedRoute><Metrics /></ProtectedRoute>} />
      </Routes>
    </Router>
  )
}

export default App
