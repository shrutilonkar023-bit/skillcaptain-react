import { useEffect, useState } from "react";
import Home from "./Components/Home";

export default function App(){

  const[name,setName] = useState("Shruti");
  const[age,setAge] = useState(20);
  const[count,setCount] = useState(0);

  const[start,setStart] = useState(false);

  useEffect(()=>{

    if(!start) return;

    let timer = setInterval(()=>{
      setCount(count=> count+1);
    },1000)

    return ()=> clearInterval(timer);

  },[start])

    return(
      <>
        <h1>Hello {name}</h1>
        <p>my age is {age}</p>
        <h1>Count {count}</h1>
       <button onClick={()=>setStart(!start)}>Start</button>
      </>
    )
}