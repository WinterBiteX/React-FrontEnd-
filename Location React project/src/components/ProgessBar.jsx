import { useState,useEffect } from "react";
const TIMER = 3000;
export function ProgressBar(){
    const[remainingTime,setRemainingTime] = useState(TIMER) // handle the progress bar //

  useEffect(()=>{
    console.log('progreesive')
    const Timer = setInterval(()=>{                         // set an interval in every 10 second//
      setRemainingTime((prevTime) => prevTime - 10)
    },10);

    return(()=>{
      clearTimeout(Timer)

    })
  },[])

  return(
    <progress value={remainingTime} max={TIMER}/>
  )

};