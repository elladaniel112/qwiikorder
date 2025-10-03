"use client"
import { useEffect, useState } from "react";

export default function Login () {
    const [count,setCount] = useState(0)

    useEffect(()=>{
        const handleFetch = async()=>{
            const response = await fetch("https://dummyjson.com/products");
            const data = response.json();
            console.log(data);
        }
        handleFetch();
    })
    return (
        <main>
            <div className="flex flex-col justify-center items-center">
                <p className="text-xl font-bold">Count: {count}</p>
                <button onClick={()=>(setCount(count + 1))} className="w-[100px] h-[50px] bg-blue-500 rounded-xl">increment</button>
                <button onClick={()=>(setCount(count - 1))} className="w-[100px] h-[50px] bg-orange-500 rounded-xl mt-3">Decrement</button>
            </div>   
        </main>
    )
}


