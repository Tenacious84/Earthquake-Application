import { useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { fetchEarthquakes } from './reducers/earthquakeReducer'


function App() {
  const dispatch = useDispatch()
  const { data, loading, error } = useSelector((state) => state.earthquake)

  const [starttime, setStartTime] = useState('')
  const [endtime, setEndTime] = useState('')
  const [magnitude, setMagnitude] = useState('')


  function handleClick() {
    dispatch(fetchEarthquakes(starttime, endtime, magnitude))
    console.log(data)
  }
  return (
    <>
      <div>
        <h1>🌎Earthquake Data</h1>
      </div>
      <div className="userInput">
        <input type="date" value={starttime} onChange={(e) => setStartTime(e.target.value)} />
        <input type="date" value={endtime} onChange={(e) => setEndTime(e.target.value)} />
        <input type="number" value={magnitude} onChange={(e) => setMagnitude(e.target.value)} />
        <div><button onClick={handleClick}>Fetch</button></div>
      </div>

    </>
  )
}

export default App
