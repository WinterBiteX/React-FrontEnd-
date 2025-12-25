import {calculateInvestmentResults} from "../util/investment.js"
import {formatter} from "../util/investment.js"
export function Result({input}){
    const result = calculateInvestmentResults(input)
    const initialInvestment = result[0].valueEndOfYear - result[0].interest - result[0].annualInvestment
    
    console.log(result)
    console.log(input)
    
    return(
        <table id="result">
        <thead>
            <tr>
                <th>Year</th>
                <th>Investment Value</th>
                <th>Interest(year)</th>
                <th>Total Interest</th>
                <th>Invested Captial</th>
            </tr>
        </thead>
        <tbody>
            {result.map((yearData)=>{
                const totalInterest = yearData.valueEndOfYear - yearData.annualInvestment * yearData.year - initialInvestment
                const totalAmountInvested = yearData.valueEndOfYear - totalInterest
                return(
                    <tr key={yearData.year}>
                    <td>{yearData.year}</td>
                    <td>{formatter.format(yearData.valueEndOfYear)}</td>
                    <td>{formatter.format(yearData.interest)}</td>
                    <td>{formatter.format(totalInterest)}</td>
                    <td>{formatter.format(totalAmountInvested)}</td>
                    </tr>
                )

                
            })}
        </tbody>
        
      </table>
    )
       
    
     
}