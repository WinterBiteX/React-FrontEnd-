import { ProgressBar } from "./ProgressBar"
import { Answers } from "./Answers"
import { useState } from "react"
import { QUESTIONS } from "../questions"
export function Question({isSelectAnswer,onTimeOut,index}){
    const [answer,setAnswer] = useState(

        {selectedAnswer:'',
        isCorrect:''})
        

        function handleSelectAnswer(answer){
            setAnswer({
                selectedAnswer:answer,
                isCorrect:null
            })

            setTimeout(()=>{
                setAnswer({
                    selectedAnswer:answer,
                    isCorrect:QUESTIONS[index].answers[0] === answer
                })
                setTimeout(()=>{
                    isSelectAnswer(answer)// function sent the answer to the connecting function in quiz component after the check wheither the selected answer is correct or not//

                },2000)
            },1000)

        }
        let answered = ''
        if(answer.selectedAnswer && answer.isCorrect != null){
            answered = answer.isCorrect ? 'correct':'wrong'
        }else if(answer.selectedAnswer){
            answered = 'answered'
        }

    return(
        <div id='question'>
            <ProgressBar onTimeOut={onTimeOut} Timer={10000}/> 
            <h2>{QUESTIONS[index].text}</h2>
            <Answers
                
                answered={answered} 
                selectedAnswer={answer.selectedAnswer}
                isSelectAnswer={handleSelectAnswer}
                answerList={QUESTIONS[index].answers}/>
               
            </div>
        

    )
}