import { Outlet,Link } from "react-router-dom";
function Dashboard1(){
    return(
        <>
        <h1>Dashboard</h1>
        <Link to="/profile">Profile</Link>
        <Link to="/marks">Marks</Link>
        <Outlet/>
        </>
    )
}
export default Dashboard1;