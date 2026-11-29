import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <div className='grid grid-cols-12 gap-4'>
      <div className='bg-red-500 col-span-4'>Hello there</div>
      <div className='bg-green-600 col-span-5'>Hello there2</div>
      <div className='bg-blue-700 col-span-3'>Hello there3</div>
    </div>
    <div className='flex'>
      <div className='bg-red-900 w-[30%]'>Hello there</div>
      <div className='bg-orange-600 w-[50%]'>Hello there2</div>
      <div className='bg-blue-700 w-[20%]'>Hello there3</div>
    </div>   
    </div>
  )
}

export default App
