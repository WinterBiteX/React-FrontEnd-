import { useRef } from "react";
export function Answers({selectedAnswer,answered,isSelectAnswer,answerList}){
    const suffledAnswers = useRef()
    if(!suffledAnswers.current){
        suffledAnswers.current = [...answerList]
        suffledAnswers.current.sort(()=> Math.random() - 0.5);
    }
    return(
        <ul id='answers'>
        {suffledAnswers.current.map((answer) =>{
           const isSelected = (selectedAnswer === answer);// to check the select answer is from that particular list of answer//
           let cssClass = ''
           if (answered === 'answered' && isSelected ){     // give styling to the selected answer based on the user selected answer
               cssClass = 'selected'
           }

           if ((answered === 'correct' || answered === 'wrong') && isSelected){   // giving styling to correct or wrong answer based on which is selected
               cssClass = answered

           }
           return(
               <li key={answer} className="answer">
                   <button onClick={()=>isSelectAnswer(answer)} className={cssClass} disabled={answered !== ''}>
                       {answer}
                   </button>
               </li>
           )

       }
               
           )}
       </ul>
    )
}