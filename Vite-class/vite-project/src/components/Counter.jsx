import {useEffect, useState} from 'react'

const Counter = () => {
    const [count,setCount]=useState(0)
  
    useEffect(()=>{
        console.log("Inside useEffect")
    },[count])
    const increment=()=>{
        console.log("Increment button clicked")
        setCount(count+1)
    }
    const decrement=()=>{
        console.log("Decrement button clicked")
        setCount(count-1)
    }
    return (
        <>
        <div className="w-[400px] text-3xl m-4 mx-auto flex flex-col justify-center items-center p-4 rounded-md shadow-md border-2">
            <h1 className="text-3xl mb-2 font-bold"> Counter</h1>
            <p className="text 2xl mb-2">{count}</p>
        <div className="flex gap-3">
            <button className="bg-blue-400 text-white px-4 py-2 rounded-md"onClick={increment}>Increment</button>
            <button className="bg-red-400 text-white px-4 py-2 rounded-md" onClick={decrement}>Decrement</button>
        </div>
        </div>
        </>
    )
}

export default Counter 