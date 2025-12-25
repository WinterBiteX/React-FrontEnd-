import { useState,useEffect } from "react"
export function ProgressBar({onTimeOut,Timer}){

    const[remainingTime,setRemainingTime] = useState(Timer)

    useEffect(()=>{

        console.log('Setting timeout')                        // useeffect is used when the function triggered based on the ontimeout and timer in order
                                             // to avoid the setting multiple timer for each reload
        const timer = setTimeout(onTimeOut,Timer)
        return(()=>{
            clearTimeout(timer)            // clean up function used to clear time when the quiz is over //
        })

    },[Timer,onTimeOut])


    useEffect(()=>{
        console.log('Setting interval')
        const interval = setInterval(()=>{
            setRemainingTime((prevTime) => prevTime - 100)     // it useeffect is also used to in time interval in order execute only once 
        },100)
        return(()=>{
            clearTimeout(interval)                 // clean up function in order to clear the existing interval

        })

    },[])

    
    
    return(
        <progress id='question-time' value={remainingTime} max={Timer}/>
    )
}