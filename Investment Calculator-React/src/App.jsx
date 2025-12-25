import {useState} from 'react'
import { Header } from "./Component/Header"
import { Result } from "./Component/Result"
import { UserInput } from "./Component/UserInput"

function App() {
  const[userInput,setUserInput]=useState({
    initialInvestment : 1000,
    annualInvestment :1200,
    expectedReturn :6,
    duration: 10
 })
 function handleChange(inputIdentifier,newValue){
     setUserInput((prevUserInput)=>{
         return{
             ...prevUserInput,
             [inputIdentifier] : +newValue
         }
     })
 }
 const isValidDuration = userInput.duration > 0
  return (
    <>
    <Header/>
    <UserInput userInput={userInput} onChangeInput={handleChange}/>
    {isValidDuration && <Result input={userInput}/>}
    {!isValidDuration &&
    <p className="center"><span>&#9888;</span> Enter a Valid Duration greater than zero! </p>}
    
    
    </>

    
    

  )
}

export default App
