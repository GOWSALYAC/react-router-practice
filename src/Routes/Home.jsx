import { Link } from "react-router-dom";
function Home(){
    return(
        <>
        <h1>Home page</h1>
        <Link to="/About">Go to about page</Link>
        </>
    )
}
export default Home;
