import { useState } from 'react'
import './App.css'

const App = () => {
const [num, setNum] = useState<number>(0);
  const [operacion, setoperacion] = useState<string>('');
  const [resultado, setResultado] = useState<number>(0);
  
  return (
    <>
      <p>{num} {operacion} {resultado}</p>
    <div className='calculadora'>
      <div className="resultado">
        <p>{resultado}</p>
      </div>
      <div className='teclado'>
        <div className='numeros'>
        <button onClick={()=>{if (operacion == ''){setNum(1)} else {setResultado(1)} }}>1</button>
        <button onClick={()=>{if (operacion == ''){setNum(2)} else {setResultado(2)} }}>2</button>
        <button onClick={()=>{if (operacion == ''){setNum(3)} else {setResultado(3)} }}>3</button>
        <button onClick={()=>{if (operacion == ''){setNum(4)} else {setResultado(4)} }}>4</button>
        <button onClick={()=>{if (operacion == ''){setNum(5)} else {setResultado(5)} }}>5</button>
        <button onClick={()=>{if (operacion == ''){setNum(6)} else {setResultado(6)} }}>6</button>
        <button onClick={()=>{if (operacion == ''){setNum(7)} else {setResultado(7)} }}>7</button>
        <button onClick={()=>{if (operacion == ''){setNum(8)} else {setResultado(8)} }}>8</button>
        <button onClick={()=>{if (operacion == ''){setNum(9)} else {setResultado(9)} }}>9</button>
      </div>
      <div className='operaciones'>
        <button onClick={()=>setoperacion('+')}>+</button>
        <button onClick={()=>setoperacion('-')}>-</button>
        <button onClick={()=>setoperacion('/')}>/</button>
        <button onClick={()=>setoperacion('*')}>*</button>
        <button onClick={()=>{
            if(operacion == '+'){
                setResultado(num + resultado)
            }else if(operacion == '-'){
                setResultado(num - resultado)
            }else if(operacion == '/'){
                setResultado(num / resultado)
            }else if(operacion == '*'){
                setResultado(num * resultado)
            }else{
                setResultado(-1)
            }
            setoperacion('')
        }}>=</button>
      </div>
      </div>
      
    </div>
    </>
  )
}

export default App
