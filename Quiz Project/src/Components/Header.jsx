import img from '../assets/quiz-logo.png'
export function Header(){
    return(
        <header>
            <img src={img} alt='quiz Logo'/>
            <h1>ReactQuiz</h1>
        </header>
    )

}