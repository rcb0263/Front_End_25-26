'use client'

import { SetStateAction, useState } from "react"
import Producto from "./components/product"
import "./page.css";
export type CosaCompra = {
  name: string,
  id: string
}

export default function Home() {
  //const [contador, setContador] = useState<number>(0)
  const [listilla, setListilla] = useState<CosaCompra[]>([])
  
  const productos = ['tebeo', 'laserdisc', 'pc']
  return (
    <div>
      <div>
        <h2>cosas compradas</h2>
        {listilla.map((e)=>{return <div key={e.id}>
          <h3 onClick={()=>{setListilla(listilla.filter((h)=>h.id!== e.id))}} className="elementoLista">{e.name}</h3>

        </div>})}
      </div>
      <div>
        <h2>Productos a Comprar</h2>
        {productos.map((e)=>{
          return <Producto name={e} lista={listilla} setLista={setListilla} key={e}/>
        })}
      </div>
    </div>
  )
}
