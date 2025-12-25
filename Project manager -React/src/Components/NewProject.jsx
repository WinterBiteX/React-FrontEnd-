import {Input} from './Input.jsx'
import {useRef} from 'react'
import { Modal } from './Modal.jsx'
export function NewProject({onAdd,onCancel}){
    const title = useRef()
    const description = useRef()
    const dueDate = useRef()
    const modal = useRef()
    function handleSave(){
        const EnteredTitle = title.current.value
        const EnteredDescription = description.current.value
        const EnteredDueDate = dueDate.current.value

        if(EnteredTitle.trim() === "" || EnteredDescription.trim() === "" || EnteredDueDate === ""){
            modal.current.open()
            return
        }
        
        onAdd({
            title:EnteredTitle,
            description:EnteredDescription,
            dueDate:EnteredDueDate
        })

        
    }
    return(
        <>
        <Modal ref={modal} ButtonCaption = "Close">
            <h2 className="text-xl font-bold text-red-500 my-4">Invalid Input!</h2>
            <p className="text-stone-700 mb-4 ">Oops... looks like you forgot to enter a valid values!</p>
            <p className="text-stone-700 mb-4 ">Please make sure to provide accurate information to the following input field.</p>
        </Modal>
        <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
            <li><button className="text-stone-800 hover:text-stone-950" onClick = {onCancel}>Cancel</button></li>
            <li><button className=" px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950" 
            onClick = {handleSave}>Save</button></li>
        </menu>
        <div >
           <Input type="text" ref={title} label = "Title" textarea = {false} />
           <Input  ref={description} label = "Description" textarea = {true}/>
           <Input type="date" ref={dueDate} label = "DueDate" textarea = {false}/>
        </div>
        </div>
        </>
    )
}