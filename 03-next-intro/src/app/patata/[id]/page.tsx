'use client';

import { getCharacterById } from "@/lib/api/character";
import { Character } from "@/types";
import { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const EstaRecibeId = () => {
  const {id} = useParams();

  const [personaje, setPersonaje]= useState<Character|null>(null);
  const [error, setError]= useState<boolean>(false);
  const [loading, setLoading]= useState<boolean>(false);

  useEffect(()=>{
    setLoading(true)
    getCharacterById(Number(id)).then((res)=>{
        setLoading(false)
        setPersonaje(res);
    }).catch((e:AxiosError)=>{
        setLoading(false)
        setError(true)
    }).finally(()=>{

    })
  },[id])
  return (
    <div>
        <h1>Hasta qui recibe id y dicho id: {id}</h1>
        {personaje && <img src={personaje!.image}/>}
        {loading && <h1>LOADING...</h1>}
        {error && <h1>ERROR</h1>}
    </div>
  );
}

export default EstaRecibeId;