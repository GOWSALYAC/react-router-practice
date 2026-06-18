import { Link } from "react-router-dom";

function Home1(){
    return(
        <>
        <h1>Home Page</h1>
        <Link to="/student">Go to student</Link>
        <Link to="/dashboard">Go to Dashboard</Link>
        </>
    )
}
export default Home1;
