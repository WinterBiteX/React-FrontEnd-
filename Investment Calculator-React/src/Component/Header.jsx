const img="src/assets/investment-calculator-logo.png"
export function Header(){
    return(
        <header id="header" >
        <img src={img} alt="logo showing money bank"></img>
        <h1>Investment Calculator</h1>
        </header>
    )
}