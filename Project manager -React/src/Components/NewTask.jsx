import {useState} from 'react'
import { Modal } from './Modal'
import { useRef } from 'react'
export function NewTask({onAdd}){
    const[enteredTask,setEnteredTask] = useState('')
    const dialog =useRef()

    function handleChange(event){
        setEnteredTask(event.target.value)

    }
    function handleAddTask(){
        if(enteredTask.trim() === ''){
            dialog.current.open()
            return;
        }
        onAdd(enteredTask)
        setEnteredTask('')
    }
    
    return(
        <>
        
        <Modal ref={dialog} ButtonCaption="Close">
            <h2 className="text-xl font-bold text-red-500 my-4">Invalid Input!</h2>
            <p className="text-stone-700 mb-4 ">Please Enter a valid Task.</p>
        </Modal>
        
        <div className="flex items-center gap-4">
            <input type="text" 
            className="w-64 px-2 py-1 rounded-sm bg-stone-200" 
            onChange={handleChange}
            value={enteredTask}/>
            <button className="text-stone-700 hover:text-stone-950"
            onClick={handleAddTask}>Add Task</button>
        </div>
        </>
    )
}