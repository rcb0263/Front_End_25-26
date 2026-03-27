'use client'
import { useLista } from "@/context/listaContext";
import { useRouter } from "next/navigation";

const Page = () => {

  const {lista} = useLista()
  const router = useRouter()
  return (
    <div className="listContainer">
      <button onClick={()=>router.push("/addToListPage")}>go to</button>
      {lista.map(e=><p key={e} >{e}</p>)}
      </div>
  ); 
}
export default Page;