import { useState } from 'react'
import './App.css'
import Gallery from './components/Gallery';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>React Gallery</h1>
      <Gallery />
    </>
  )
}

export default App
