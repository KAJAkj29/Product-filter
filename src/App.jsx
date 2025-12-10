import React,{useState} from 'react'
import data from './data.json'

function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filterbtn = data.filter((item) => selectedCategory === "all" || item.category === selectedCategory )
  return (
    <>

    {/* Filter Buttons */}


    <div className=' w-full h-100% bg-[#456882]'>
    
      <div className="flex flex-wrap justify-center gap-3 mb-8 bg-cyan-950 p-3">
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "all"
              ? "bg-cyan-400 text-white"
              : "text-white hover:border-2"
          }`}
          onClick={() => setSelectedCategory("all")}
        >
          All Products
        </button>
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "men's clothing"
              ? "bg-cyan-400 text-white"
              : "text-white hover:border-2"
          }`}
          onClick={() => setSelectedCategory("men's clothing")}
        >
          Men's Clothing
        </button>
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "women's clothing"
              ? "bg-cyan-400 text-white"
              : "text-white hover:border-2"
          }`}
          onClick={() => setSelectedCategory("women's clothing")}
        >
          Women's Clothing
        </button>
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "jewelery"
              ? "bg-cyan-400 text-white"
              : "text-white hover:border-2"
          }`}
          onClick={() => setSelectedCategory("jewelery")}
        >
          Jewelry
        </button>
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "electronics"
              ? "bg-cyan-400 text-white"
              : "text-white hover:border-2"
          }`}
          onClick={() => setSelectedCategory("electronics")}
        >
          Electronics
        </button>
      </div>


    <div className='w-full h-auto grid lg:grid-cols-3 sm:grid-cols-2 items-center'>
    {
      filterbtn.map((d1) =>(
        <div key={d1.id} className='bg-[#E3E3E3] shadow-2xl shadow-black w- h-[38rem] rounder-2xl  mx-10 my-4'>
          <img src={d1.image} alt={d1.title} className='w-full h-[19rem] shadow-2xs' />
          
          <div className='p-5'>

          
          
          <h1 className='text-2xl text-center text-cyan-700'>{d1.title}</h1>
          <p className='py-5 text-xl'>
            {d1.description}
          </p>
          <h2><span className='text-yellow-500 font-bold text-3xl'>{d1.price}</span> $</h2>
          <button className='w-full bg-blue-400 text-white font-bold py-4 my-4 cursor-pointer hover:bg-red-600 hover:rounded-4xl hover:text-white'>Add Card</button>
          </div>
        </div>
        
      ))
    }
    </div>
    </div>
    </>
  )
}

export default App