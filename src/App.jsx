import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <div className="container py-lg">
        <div className="text-center mb-lg">
          <h1 className="mb-md">Welcome to CheeKjsx</h1>
          <p className="text-secondary text-lg">A modern React + Vite application</p>
        </div>
        
        <div className="grid-3">
          <div className="card">
            <h3 className="mb-md">⚡ Fast</h3>
            <p>Lightning-fast build times with Vite's modern tooling.</p>
          </div>
          <div className="card">
            <h3 className="mb-md">⚛️ React</h3>
            <p>Build user interfaces with React's powerful component system.</p>
          </div>
          <div className="card">
            <h3 className="mb-md">🎨 Professional</h3>
            <p>Modern CSS framework included for beautiful styling.</p>
          </div>
        </div>

        <div className="card mt-lg p-lg text-center">
          <h2 className="mb-lg">Counter Demo</h2>
          <p className="text-secondary mb-lg">Click the button to increment</p>
          <button className="btn btn-primary mb-md" onClick={() => setCount((count) => count + 1)}>
            Count: <strong>{count}</strong>
          </button>
          <p className="text-sm text-muted mt-md">State updates are instant with React</p>
        </div>
      </div>
    </div>
  )
}

export default App
