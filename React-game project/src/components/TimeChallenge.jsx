import { useRef, useState } from "react"
import { ResultModal } from "./ResultModal"
export function TimerChallenge({title,TargetTime}){
    const timer = useRef()
    const dialog = useRef()
    const[TimeRemaining,setTimeRemaining] = useState( TargetTime*1000)
    const TimerIsActive = TimeRemaining > 0 && TimeRemaining < TargetTime * 1000

    if (TimeRemaining <= 0){
      clearInterval(timer.current) // when Timer runs out // condition //
      dialog.current.open()
    }

    function handleReset(){
      setTimeRemaining(TargetTime * 1000) // when Timer reset to its old Target time when the dialog close button is pressed //
    }

    function OnReset(){
      setTimeRemaining(TargetTime * 1000) // Timer is reseted to its Target time when the user ESC button is pressed on their keyboard //
    }

    function handleStart(){
        timer.current=setInterval(()=>{
            setTimeRemaining(prevTimeRemaining => prevTimeRemaining - 10) // function providing remaining time //
        },10)
    }
    function handleStop(){
        clearInterval(timer.current) // Timer When the button is manual clicked ie stopped the button is pressed //
        dialog.current.open()

    }
    return(
      <>
      <ResultModal ref={dialog} TargetTime={TargetTime} TimeRemaining = {TimeRemaining} onResetTime = {handleReset} OnReset = {OnReset}/>
        <section className="challenge">
          <h2>{title}</h2>
          <p className="challenge-time">
           {TargetTime} second{TargetTime > 1 ? "s":''}
          </p>
          <p>
            <button onClick ={TimerIsActive ? handleStop : handleStart}>
                {TimerIsActive ? 'Stop Timer' :" Start Timer"}
            </button>
          </p>
          <p className = {TimerIsActive ? "active": undefined}>
            {TimerIsActive ? "Timer Running" : "Timer Inactive"}
          </p>
        </section>
      </>
    )
}