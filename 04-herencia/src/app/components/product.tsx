'use client'

import type { CosaCompra } from "../page"
import './../page.css'

type Params = {
    name: string,
    lista: CosaCompra[],
    setLista: React.Dispatch<React.SetStateAction<CosaCompra[]>>
}

const Producto = ({name, lista, setLista}: Params) =>{
    return (
        <div className="elementoListaBuy">
            <h2 onClick={()=>{
                setLista([...lista,{
                    name: name,
                    id: String(Math.random())
                }])
                }}>{name}</h2>
        </div>
    )
}

export default Producto;