import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

function Modal({ children,open,onClose }) {
  
  const dialog = useRef();

  useEffect(()=>{          // using prop from state the modal is controlled by the if statement to close and open the modal //
    if(open === true){
      dialog.current.showModal();
    }else{
      dialog.current.close();
    }
  },[open])   // dependencies is used open to control the modal componenet//

               // here only when open state in true the children prop only renders and which then the timer starts other wise no timer starts when the 
               // whole app is rendered//

  return createPortal(
    <dialog className="modal" ref={dialog} onClose={onClose}> 
      {open ? children:null}   
    </dialog>,
    document.getElementById('modal')
  );
};

export default Modal;
