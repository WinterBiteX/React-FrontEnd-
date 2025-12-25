
//const intialGameBoard = [
   // [null,null,null],
   // [null,null,null],
   // [null,null,null],
//]

export function GameBoard({onSelectSquare,board}){
   // let gameBoard = intialGameBoard 

    //for  (const turn of turns){
        //const{square,player} = turn
        //const{row,Col} = square

       // gameBoard[row][Col] = player; // derving state from gameboard state 
    //}

    //const[gameBoard,setGameBoard] = useState(intialGameBoard)
    //function handleSelectSquare(rowIndex,ColIndex){
      //  setGameBoard((prevGameBoard) => {
      //  const updatedBoard = [...prevGameBoard.map(innerArray => [...innerArray])]
      //  updatedBoard[rowIndex][ColIndex] = activePlayerSymbol
       // return updatedBoard
        //})
      //  onSelectSquare();
    

    return(
        <ol id="game-board">
            {board.map((row,rowIndex) => (
                <li key={rowIndex}>
                    <ol>
                        {row.map((playerSymbol,ColIndex) => (
                            <li key={ColIndex}>
                                <button onClick={()=>{onSelectSquare(rowIndex,ColIndex)}} disabled={playerSymbol != null}>{playerSymbol}</button>
                            </li>

                        ))}
                    </ol>
                </li>

            ))}
        </ol>
    )
     
}

    
