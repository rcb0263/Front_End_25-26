

type HelloParams ={
    name: string
}


const Saludo = (name: HelloParams)=>{
    return (<h1>hola de nombre {name.name}</h1>)
}

export default Saludo;