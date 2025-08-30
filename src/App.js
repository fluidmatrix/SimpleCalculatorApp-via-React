import './App.css'
import { useState, useRef } from 'react';

function App () {
  const inputRef = useRef(null)
  const resultRef = useRef(null)
  const [result, setResult] = useState(0);

  function plus(e){
    e.preventDefault();
    setResult((result) => result + Number(inputRef.current.value));
  };
  function subtract(e){
    e.preventDefault();
    setResult((result) => result - Number(inputRef.current.value))
  }
  function multiply(e){
    e.preventDefault();
    setResult((result) => result * Number(inputRef.current.value))
  }
  const divide = e =>{
    e.preventDefault();
    if(Number(inputRef.current.value) === 0){
      alert("You cannot divide a number by Zero")
    }else {
    setResult((result) => result / Number(inputRef.current.value))
    } 

  }
  const resetInput = e => {
    e.preventDefault();
    inputRef.current.value = "";
  }
  function resetResult (e) {
    e.preventDefault();
    setResult(0)
  }

  return (
    <div className='App'>
      <div>
        <h1>Simplest Calculator for Project's Sake</h1>
      </div>
      <form>
        <p ref={resultRef}>
          {result}
        </p>
        <input
          pattern="[0-9]"
          ref={inputRef}
          type='number'
          placeholder='Type a number' 
        />
        <button className='buttons' onClick={plus}>Add</button>
        <button className='buttons' onClick={subtract}>Minus</button>
        <button className='buttons' onClick={multiply}>Multiply</button>
        <button className='buttons' onClick={divide}>Divide</button>
        <button  onClick={resetInput}>Reset Input</button>
        <button  onClick={resetResult}>Reset Result</button>
      </form>
    </div>
  )
}
export default App;