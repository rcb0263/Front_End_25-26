'use client'
import Link from "next/link";
import { useRouter } from "next/navigation";

const PatataPage=()=> {
  const router = useRouter()
  return (
    <div>
      <Link href="/patata/elsoldemisamores">Te lleva a patata/elsoldemisamores</Link>
        <button onClick={()=>{
            router.back()
        }}>Back</button>
      <h1>Esto es la pagina patata no la otra</h1>
      <Link href="/">Te lleva a home</Link>
    </div>
  );
}

export default PatataPage;