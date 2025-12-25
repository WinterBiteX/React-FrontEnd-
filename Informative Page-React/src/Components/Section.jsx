import { Children } from "react";

export  function Section({name,children,...props}){
return(
    <section{...props}>
    <h2>{name}</h2>
    {children}
    </section>

)
}