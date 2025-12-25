import {useState,useRef} from 'react'
export default function Player() {
  const EnteredPlayer = useRef()

  const[PlayerName,setPlayerName] = useState(null)
 
  
  function handleClick(){
    setPlayerName(EnteredPlayer.current.value)
    EnteredPlayer.current.value = "" // entered player name is reseted immediately after the set button is pressed where current value is declared as null //
  }
  return (
    <section id="player">
      <h2>Welcome {PlayerName ? PlayerName :"Unknown Entity"}</h2>
      <p>
        <input ref={EnteredPlayer} type="text"/>
        <button onClick = {handleClick}>Set Name</button>
      </p>
    </section>
  );
}
