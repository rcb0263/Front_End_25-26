'use client'
import Link from "next/link";
import { useRouter } from "next/navigation";


const Home = () => {
  const router = useRouter()
  return (
    <div>
      <h1>Hola Mundo</h1>
      <Link href="/patata">Te lleva a patata</Link>
      <br/>
      <button onClick={()=>{
        router.push("/patata")
      }}>patata</button>
      <br/>
      <button onClick={()=>{
        router.replace("/patata")
      }}>patata pero sin historial</button>
    </div>
  );
}

export default Home;