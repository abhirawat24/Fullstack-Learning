import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { RevenueCard } from './components/RevenueCard'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className='grid grid-cols-3'>
      <RevenueCard title={"Amount Pending"} amount={"92,321.89"} orderCount={13}/>
    </div>
  )
}

export default App
