import { useEffect, useState } from "react"
import type { CharacterT} from "./../../types"
import { api } from "../../api/api"

export const Character =(params: {id?: number, character?: CharacterT})=>{
  const [personajito, setPersonajito] = useState<CharacterT|null>(params.character ? params.character :null)

  const id = params.id;
  
  useEffect(()=>{
    {!params.character && id && api.get(`/character/${id}`).then((e)=>{setPersonajito(e.data)})}
  },[id])
  return (
    <>
        {personajito && 
        <div className="MainContainer">
            {personajito?.image && <img src={personajito?.image}/>}
            <div className="characterDataContainer">
            <h2>{personajito?.name}</h2>
            <p>{personajito?.origin.name}</p>
            <p>{personajito?.location.name}</p>
            </div>
        </div>
        }
    </>
        
  )
}
