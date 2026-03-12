import { Route, Routes } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'
import Run from './Pages/Run/Run'

function App() {

  return (
    <>
      <div className="app">

        <NavBar />
        <div className="page-container">
          <Routes>
            <Route index element={<Run />} />
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App
