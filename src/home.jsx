import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";


import axios from "axios"
import { Link } from "react-router-dom"
import handleLogout from "./Logout"
function Home() {
  const navigate=useNavigate();
  const [options, setOptions] = useState({ countries: [], sexes: [], causes: [] })
  const [year, setYear] = useState("")
  const [country, setCountry] = useState("")
  const [sex, setSex] = useState("")
  const [cause, setCause] = useState("")
  const [result, setResult] = useState(null)

  // Fetch options from backend
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/options").then(res => setOptions(res.data))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const response = await axios.post("http://127.0.0.1:8000/predict", {
      DIM_TIME: parseInt(year),
      GEO_NAME_SHORT: country,
      DIM_SEX: sex,
      DIM_DEATH_CAUSE_GHE: cause,
    })
    setResult(response.data.prediction || response.data.error)
  }

  return (

    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
        <nav className="bg-gray-800 p-4 text-white flex gap-6">
        <Link to="/" className="hover:text-yellow-400">Home</Link>
       
        <Link to="/metrics" className="hover:text-yellow-400">Metrics</Link>
        <button onClick={()=> handleLogout(navigate)}>Logout</button>
        </nav>
      <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg shadow-lg w-96">
        <input
          className="w-full p-2 mb-4 rounded bg-gray-700"
          placeholder="Year"
          value={year}
          onChange={e => setYear(e.target.value)}
        />

        <select className="w-full p-2 mb-4 rounded bg-gray-700" value={country} onChange={e => setCountry(e.target.value)}>
          <option value="">Select Country</option>
          {options.countries.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select className="w-full p-2 mb-4 rounded bg-gray-700" value={sex} onChange={e => setSex(e.target.value)}>
          <option value="">Select Sex</option>
          {options.sexes.map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        <select className="w-full p-2 mb-4 rounded bg-gray-700" value={cause} onChange={e => setCause(e.target.value)}>
          <option value="">Select Cause</option>
          {options.causes.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <button className="w-full bg-yellow-400 text-black font-semibold py-2 px-4 rounded hover:bg-yellow-500">Predict</button>
      </form>

      {result && <p className="mt-6 text-green-400">Prediction: {result}</p>}
    </div>
  )
}

export default Home;
