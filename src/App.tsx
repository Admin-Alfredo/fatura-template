import { useState } from 'react'
import FaturaProforma from './components/FaturaProforma'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <FaturaProforma/>
    </>
  )
}

export default App
