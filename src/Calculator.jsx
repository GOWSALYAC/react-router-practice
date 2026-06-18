import { useState } from "react";
function Calculator(){
  const[num1,setNum1]=useState(0);
  const[num2,setNum2]=useState(0);
  const[result,setResult]=useState(0);
  const add=()=>{
    setResult(Number(num1)+Number(num2));
  };
  const sub=()=>{
    setResult(Number(num1)-Number(num2));
  };
  const mul=()=>{
    setResult(Number(num1)*Number(num2));
  }
  const div=()=>{
    setResult(Number(num1)/Number(num2));
  }
  return(
    <div>
    <div className="cal">
      <h1>Calculator</h1>
      <input type="number" value={num1} placeholder="Enter first number" onChange={(e)=>setNum1(e.target.value)}/>
      <input type="number" value={num2} placeholder="Enter second number" onChange={(e)=>setNum2(e.target.value)}/>
      <br />
      <br />
      </div>
      <div className="but">
      <button onClick={add}>Add</button>
      <button onClick={sub}>Sub</button>
      <button onClick={mul}>Mul</button>
      <button onClick={div}>Div</button>
      </div>
      <div className="res">
      <h2>Result:{result}</h2>
      </div>
    </div>
  )
}
export default Calculator;
