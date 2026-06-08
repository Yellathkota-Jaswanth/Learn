import { useState } from 'react'

import Homepage from './components/homescreen'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Homepage></Homepage>
    </>
    
  )
}

export default App
