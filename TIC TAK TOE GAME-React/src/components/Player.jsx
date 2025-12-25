import { useState } from "react"
export function Player({intial_name,symbol,isActive,setChange}){
    const [edit_name,setEdit_Name] = useState(intial_name)
    const[isEditing,setIsEditing] = useState(false)
    let input_name = (
    <span className="player-name">{edit_name}</span>
    )
    let button_name = "Edit"
    if (isEditing){
        input_name=(
            <input type="text" required onChange={handleChange} Value={edit_name}/>
        )
        button_name = "Save"
    }

    function handleEditClick(){
        setIsEditing((editing)=>!editing)
        if(isEditing){
            setChange(symbol,edit_name)

        }
        }
        
        
    function handleChange(event){
        setEdit_Name(event.target.value)
    }
    return(
        <li className={isActive ? 'active': undefined}>
        <span className="player">
        {input_name}
        <span className="player-symbol">{symbol}</span>
        </span>
        <button onClick={handleEditClick} >{button_name}</button>
        </li>
    )

}
