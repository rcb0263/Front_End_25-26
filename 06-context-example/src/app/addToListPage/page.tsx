'use client'
import { useLista } from "@/context/listaContext"
import { useRouter } from "next/navigation"
import { useState } from "react"


const addToListPage =()=>{

    const {addToList, lista} = useLista()
    const router = useRouter();
    const [inputText, setInputText] = useState("")

    return(
        <div className="algo">
            <button onClick={()=>router.push("/")}>main</button>
            <button onClick={()=>router.push("/addToListPage/deSegunda")}>inutil</button>
            <input 
                value={inputText}
                onChange={e=>setInputText(e.target.value)}
                onKeyDown={e=>{
                    if(e.key === "Enter"){
                        addToList(inputText);
                        setInputText("")
                    }
                }}
            />
            {lista.map(e=><p key={e}>{e}</p>)}
        </div>
    )
}

export default addToListPage