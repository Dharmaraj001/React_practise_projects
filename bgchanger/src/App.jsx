import { useState } from 'react'
import './index.css'

function App() {

  const [color, setcolor] = useState("olive")

  return (
      <div className='w-full h-screen duration-200' style={{backgroundColor: color}}>
          <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
                <div className='flex flex-wrap justify-center gap-15 shadow-xl bg-white px-4 py-3 rounded-3xl'>
                    <button className='outline-none px-4 rounded-full text-white shadow-2xl cursor-pointer py-1' style={{backgroundColor: "red"}}  onClick={() => setcolor("red")}>Red</button>

                    <button className='outline-none px-4 rounded-full text-white shadow-2xl cursor-pointer py-1' style={{backgroundColor: "green"}}onClick={() => setcolor("green")}>Green</button>

                    <button className='outline-none px-4 rounded-full text-white shadow-2xl cursor-pointer py-1' style={{backgroundColor: "Blue"}}onClick={() => setcolor("blue")}>Blue</button>

                    <button className='outline-none px-4 rounded-full text-white shadow-2xl cursor-pointer py-1' style={{backgroundColor: "black"}}onClick={() => setcolor("white")}>White</button>

                    <button className='outline-none px-4 rounded-full text-white shadow-2xl cursor-pointer py-1' style={{backgroundColor: "orange"}} onClick={() => setcolor("orange")}>Orange</button>

                    <button className='outline-none px-4 rounded-full text-white shadow-2xl cursor-pointer py-1' style={{backgroundColor: "#c5cfd8"}} onClick={() => setcolor("#c5cfd8")}>Gray</button>

                    <button className='outline-none px-3 rounded-full text-white shadow-2xl cursor-pointer' style={{backgroundColor: "#7fc2c1"}}onClick={() => setcolor("#7fc2c1")}>Gray50</button>

                    <button className='outline-none px-3 rounded-full text-white shadow-2xl cursor-pointer' style={{backgroundColor: "pink"}}onClick={() => setcolor("pink")}>Pink</button>

                    <button className='outline-none px-3 rounded-full text-white shadow-2xl cursor-pointer' style={{backgroundColor: "purple"}}onClick={() => setcolor("purple")}>Purple</button>
                </div>  
          </div>
      </div>
  )
}

export default App
