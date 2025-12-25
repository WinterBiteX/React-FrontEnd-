import { useState,useCallback } from "react"
import {QUESTIONS} from '../questions.js'
import image from '../assets/quiz-complete.png'
import { Question } from "./Questions.jsx";
export function Quiz(){
    
    
    const[QuestionAnswered,setQuestionAnswered] = useState([])
    

    const questionAnsweredIndex =  QuestionAnswered.length
    // it used to stay in that paarticular question when anwsered other than moving to the next question//
    

    const questionOver = questionAnsweredIndex === QUESTIONS.length;

   
    
    const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedAnswer){

        
        setQuestionAnswered((prevAnswer)=>{                 
    
            return [...prevAnswer,selectedAnswer]

        })
    },[])
        

    const handleSkipAnswer = useCallback(()=>handleSelectAnswer(null),[handleSelectAnswer])    // it triggres when the handleselectAnswer changes

    if (questionOver){
        return(
            <div id='summary'>
                <img src={image} alt=''/>
                <h2>Quiz Completed!</h2>
            </div>
        )
    }

    

// key is provided in the progress bar in order to mount and unmount the component in the jsx code with questionansweredindex changes triggger the progress bar//
    
    return(
        <div id='quiz'>
            <Question
            key={questionAnsweredIndex}
            index={questionAnsweredIndex}
            isSelectAnswer={handleSelectAnswer}
            onTimeOut={handleSkipAnswer}/>
        </div>
    )
}
