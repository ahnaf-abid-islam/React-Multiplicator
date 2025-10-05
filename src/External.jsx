import { useState } from 'react'
import './External.css'

function External() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [ans, setAns] = useState(null)
  
  const multiply = () => {
    const result = Number(num1) *  Number(num2) 
    setAns(result) ;
  } 
  return (
    <>
    <div className='container-fluid border border-2 rounded-4 p-5 text-left' id='container'>
        <h1>Multiplier</h1>

        <div>
        <label>Enter Operant 1:</label><br />
        <input value={num1}
        onChange={(e) => setNum1(e.target.value)}
        type="number" required name='' className='bg-white border border-2 rounded-3 form-control'/>
        </div>
        <br />
        <div>
        <label>Enter Operant 2:</label><br />
        <input value={num2}
        onChange={(e) => setNum2(e.target.value)} type="number" className='bg-white border border-2 rounded-3 form-control'/>
        </div>
        <br />
            {
      ans !== null && ( <p>Answer : {ans}</p> )
    }
        <br />
        <button 
        onClick={multiply}
        id='button' >Multiply</button>
    </div>


    </>
  )
}

export default External
