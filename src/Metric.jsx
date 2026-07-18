import { useEffect, useState } from "react"
import axios from "axios"
import "./metrics.css"

function Metrics() {
  const [metrics, setMetrics] = useState(null)
  const [showMetrics, setShowMetrics] = useState(false)

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/metrics")
      .then(res => setMetrics(res.data))
      .catch(err => console.error("Error fetching metrics:", err))

    // Show metrics after plane animation finishes (4s)
    const timer = setTimeout(() => setShowMetrics(true), 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-400 to-blue-900 relative overflow-hidden">
      {/* Plane animation */}
      <div className="plane"></div>

      {/* Metrics card appears after plane */}
      {showMetrics && (
        <div className="metrics-card">
          <h2 className="title">✈️ Model Accuracy ✈️</h2>
          {metrics ? (
            <ul className="metrics-list">
              <li>Train R²: {metrics.train_r2.toFixed(3)}</li>
              <li>Test R²: {metrics.test_r2.toFixed(3)}</li>
              <li>MSE: {metrics.mse.toFixed(3)}</li>
              <li>MAE: {metrics.mae.toFixed(3)}</li>
            </ul>
          ) : (
            <p className="loading">⚡ Scanning metrics...</p>
          )}
        </div>
      )}
    </div>
  )
}

export default Metrics
