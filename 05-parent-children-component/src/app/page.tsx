'use client'
import Image from "next/image";
import styles from "./page.module.css";
import ContainerButtonBack from "./components/ContainerButtonBack";
import { useState } from "react"

const mainPage = ()=> {
    const [showModal, setShowModal] = useState<boolean>(false)

  return <div>
    <h1>Nuestra pagina principal</h1>
    <button onClick={()=>setShowModal(true)}>Enseñar Modal</button>
    {showModal && <ContainerButtonBack setShowModal={setShowModal}>
      <h2>Este es el titulo del contenedor</h2>
      <p>redes</p>
      
    </ContainerButtonBack>}
  </div>
}

export default mainPage;