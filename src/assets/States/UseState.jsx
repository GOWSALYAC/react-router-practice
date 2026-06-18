import { useEffect ,useState} from "react";
function Counter(){
    useEffect(()=>{
        const timer=setInterval(()=>{
            console.log("Running");
        },1000);
        return()=>{
            clearInterval(timer);
        }
    },[]);
    return(
        <>
        <h1>{timer}</h1>
        </>
    )
}
export default Counter;
