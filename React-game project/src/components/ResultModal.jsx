import { forwardRef,useImperativeHandle,useRef } from "react"
import { createPortal } from "react-dom"
export const ResultModal = forwardRef(function ResultModal({TargetTime,TimeRemaining,onResetTime,OnReset},ref){
    const dialog = useRef()
    const YouLost = TimeRemaining <= 0
    const FormattedRemainingtime = (TimeRemaining / 1000).toFixed(2)
    const Score = Math.round((1 - TimeRemaining / (TargetTime * 1000)) * 100)
    useImperativeHandle(ref,() =>{
        return {
            open(){
                dialog.current.showModal()

            }
        }
    })
    return createPortal(
        <dialog ref = {dialog} className = "result-modal" onClose={OnReset} >
            {YouLost && <h2> You Lost</h2>}
            {!YouLost && <h2>You score : {Score}</h2>}
            <p>The Target Time was <strong> {TargetTime} seconds</strong> </p>
            <p>You Stopped the timer at <strong> {FormattedRemainingtime} seconds Left </strong></p>
            <form method ='dialog' onSubmit={onResetTime}>
                <button>Close</button>
            </form>
        </dialog>,
        document.getElementById("modal") // created portal to transfer the jsx  code to index.html div//
    )
})
