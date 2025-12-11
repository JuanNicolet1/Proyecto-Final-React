import { useState } from "react";

export default function BotonCompra() {
    const [contador, setContador] = useState(0);

    return(
        <div>
            <p>{contador} </p>
            <button onClick={()=>setContador(contador+1)}> Comprar </button>
        </div>
    )
}