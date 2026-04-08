'use client'
import Link from "next/link";

const Page = () => {
  return (
    <div>
      <h1>Pagina principal</h1>
      <button onClick={()=>{
        document.cookie = "esLegal=true; path=/"
      }}>Soy Legal</button>
      <button onClick={()=>{
        document.cookie = 'esLegal=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/'
      }}>Soy un Macarra, soy un Ortera, voy a toda ostia por la carretera</button>
      <Link href={'/importante'}>Ir a pagina Super Importante</Link>
    </div>
  );
}

export default Page;