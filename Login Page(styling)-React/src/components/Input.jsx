export default function CustomInput({label,invalid,...props}){

    let LabelClasses = "block mb-2 text-xs font-bold tracking-wide uppercase ";
    let InputClasses = "w-full px-3 py-2 leading-tight border rounded shadow bg-stone-300 ";
    if (invalid){
        LabelClasses += "text-red-400";
        InputClasses += "text-red-500 bg-red-100 border-red-300";
    }else{
        LabelClasses += "text-stone-300";
        InputClasses +="text-grey-700 bg-stone-300";
    }
    return(
        <p>
            <label className = {LabelClasses} >{label}</label>
            <input  className = {InputClasses}  {...props}/>
        </p>
    )
}