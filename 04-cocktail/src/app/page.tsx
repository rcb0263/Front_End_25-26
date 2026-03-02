'use client';

import { CocktailList } from "@/components/listaCocktails";
import { getCocktailsByName } from "@/lib/api/cocktails";
import { Cocktail } from "@/types";
import { AxiosError } from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const Page = () => {

  const [cocktails, setCocktails]= useState<Cocktail[]|null>(null);
  const [name, setName]= useState<string>('');
  const [FinalName, setFinalName]= useState<string>('');
  const [error, setError]= useState<boolean>(false);
  const [loading, setLoading]= useState<boolean>(false);

  useEffect(()=>{
    if(name != ''){
      setLoading(true)
      getCocktailsByName(String(name)).then((res)=>{
          setLoading(false)
          setCocktails(res);
      }).catch((e:AxiosError)=>{
          setLoading(false)
          setError(true)
      }).finally(()=>{

      })
    }
  },[FinalName])
  return (
    <div>
      <h1>Busqueda de cocktails</h1>
      <input
        value={name} 
        onChange={(e)=>{
          setName(e.target.value)
      }}/>
      <button
      onClick={()=>{
        setFinalName(name)
        }}>Search</button>
        {cocktails && <CocktailList cocktails={cocktails}/>}
        {loading && <h1>LOADING...</h1>}
        {error && <h1>ERROR</h1>}
    </div>
  );
}

export default Page;
