import { useState } from 'react'
import Calcular from './Components/Calcular'

function App() {
  const [count, setCount] = useState(0)

  return (
   <Calcular/>
  )
}

export default App
