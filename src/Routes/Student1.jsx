import { Link } from "react-router-dom";
function Student1(){
    return(
        <>
        <h1>Students Page</h1>
        <Link to="/student/101">student 101</Link>
        <Link to="/student/102">student 102</Link>  
        <Link to="/student/103">student 103</Link>
        </>
    )
}
export default Student1;