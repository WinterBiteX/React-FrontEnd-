export function Log({turns}){
    return(
        <ol id='log'>
            {turns.map((turn)=>(
                <li key={`${turn.square.row}${turn.square.Col}`}>{turn.player} select {turn.square.row},{turn.square.Col}</li>
            ))}
           
        </ol>
    )
}