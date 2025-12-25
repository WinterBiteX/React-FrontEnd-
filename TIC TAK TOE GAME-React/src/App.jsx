import {useState} from 'react'
import { Player } from "./components/Player"
import { GameBoard } from "./components/GameBoard"
import { Log } from './components/Log'
import { WINNING_COMBINATIONS } from './WinningComb.js'
import { GameOver } from './components/GameOver.jsx'

const intialGameBoard = [
  [null,null,null],
  [null,null,null],
  [null,null,null],
]



function derivedActivePlayer(gameTurns){
  let currentPlayer= 'X'
  if(gameTurns.length>0 && gameTurns[0].player === 'X'){
    currentPlayer = "O"
  }
  return currentPlayer
} 



function deriveGameboard(gameTurns){
  let gameBoard = [...intialGameBoard.map((array)=>[...array])]

    for  (const turn of gameTurns){
        const{square,player} = turn
        const{row,Col} = square

        gameBoard[row][Col] = player; // derving state from gameboard state 
    }
    return gameBoard

}




function deriveWinner(gameBoard,saveName){
  let winner = null
  for ( const combination of WINNING_COMBINATIONS){
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column]
    const secondSquareSymbol =  gameBoard[combination[1].row][combination[1].column]
    const thirdSquareSymbol =  gameBoard[combination[2].row][combination[2].column]
    if (
      firstSquareSymbol && 
      firstSquareSymbol === secondSquareSymbol && 
      firstSquareSymbol === thirdSquareSymbol
      )
      {
      winner = saveName[firstSquareSymbol];

    }
   }
   return winner

}



function App() {
  //const[activePlayer,setActivePlayer] = useState('X')

  const[gameTurns,setGameTurns] = useState([])
  const[saveName,setNameSave] = useState({
    'X':'player1',
    'O':'player2'
  })
  
  const activePlayer = derivedActivePlayer(gameTurns)// derived state from  gameTurn state 
  
  const gameBoard = deriveGameboard(gameTurns)
  const winner = deriveWinner(gameBoard,saveName) 
  const hasDraw = gameTurns.length === 9 && !winner
  
  function handleRematch(){
    setGameTurns([])
  }
  function handleSaveName(symbol,player){
    setNameSave((prevName)=>{
      return {
        ...prevName,
        [symbol] : player
      }
    })
  }

  function handleSelectSquare(rowIndex,ColIndex){

    //setActivePlayer((curActivePlayer) => curActivePlayer ==='X'  ? 'O':'X')
    setGameTurns((prevTurns) =>{
      const currentPlayer = derivedActivePlayer(prevTurns)
      
      const updatedTurns = [{square:{row:rowIndex,Col:ColIndex},player:currentPlayer},...prevTurns]
      return updatedTurns 
    })
  }
  return(
    <main>
      <div id='game-container'>
        <ol id="players" className="highlight-player">
         <Player intial_name="Player 1" symbol="X" isActive={activePlayer === 'X'} setChange={handleSaveName}/>
         <Player intial_name="Player 2" symbol="O" isActive={activePlayer === 'O'} setChange={handleSaveName}/>
        </ol>
        {(winner || hasDraw) && <GameOver winner ={winner} onRematch={handleRematch}/>}
        <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard}/>
      </div>
      <Log turns={gameTurns}/>
    </main>
  )
  
}

export default App
