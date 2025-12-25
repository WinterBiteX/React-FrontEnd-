import {forwardRef,useImperativeHandle,useRef} from 'react'
import { createPortal } from 'react-dom';
import { Button } from './Button.jsx';


export const Modal = forwardRef(function Modal({children,ButtonCaption},ref){
    const dialog = useRef()
    useImperativeHandle(ref,() => {
        return {
            open(){
                dialog.current.showModal()
            }
            
        }
    })
    return createPortal(
        <dialog ref = {dialog} className="backdrop:bg-stone-900/90 p-4 rounded-md shadow">
            {children}
            <form method = "dialog" className="mt-4 text-right">
                <Button>{ButtonCaption}</Button>
            </form>
        </dialog>,
        document.getElementById('modal-root')
    )
})