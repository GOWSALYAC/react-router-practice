import { Outlet,Link } from "react-router-dom";

function Dashboard() {
    return (
        <>
            <h1>Dashboard</h1>
<Link to="profile">Profile Page</Link>
            <Outlet />
        </>
    );
}

export default Dashboard;