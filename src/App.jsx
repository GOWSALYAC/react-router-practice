// import { Routes, Route, NavLink } from "react-router-dom";
// import Home from "./Routes/Home";
// import About from "./Routes/About";
// import Login from "./Routes/Login";
// import Dashboard from "./Routes/Dashboard";
// import NotFound from "./Routes/NotFound";
// import Profile from "./Routes/Profile";
// import Student from "./Routes/Student";
// function App() {
//   return (
//     <>
//     <NavLink to="/" style={({ isActive }) => ({
//     backgroundColor: isActive ? "yellow" : "white"
//   })}>Home</NavLink>
//     <NavLink to="/About">About</NavLink>
//     <Routes>
//         <Route path="*" element={<NotFound/>} />
//         <Route path="/dashboard" element={<Dashboard />}>
//   <Route path="profile" element={<Profile />} />
// </Route>
//  <Route path="/student/:id" element={<Student />} />
//     <Route path="/Login" element={<Login/>}/>
//     <Route path="/" element={<Home />} />
//     <Route path="/about" element={<About />} />
//     </Routes>
//     </>
//   );
// }

// export default App;


import {Routes,Route,Link,NavLink,useParams} from "react-router-dom";
import Home1 from "./Routes/Home1";
import Student1 from "./Routes/Student1";
import Marks from "./Routes/Marks";
import Profile1 from "./Routes/Profile1";
import Dashboard1 from "./Routes/Dashboard1";
import StudentDetailsPage from "./Routes/StudentDetailsPage";
import NotFound1 from "./Routes/NotFound1";
function App(){
  return(
    <>
    <NavLink to="/" style={({ isActive }) => ({
  backgroundColor: isActive ? "yellow" : "white"
})}>Home</NavLink>
      <NavLink
        to="/student"
        style={({ isActive }) => ({
          backgroundColor: isActive ? "yellow" : "white"
        })}>Students</NavLink>
      <NavLink to="/dashboard" style={({ isActive }) => ({ backgroundColor: isActive ? "yellow" : "white"
        })}>Dashboard</NavLink>
    
    <Routes>
      <Route path="/" element={<Home1/>}/>
      <Route path="/dashboard" element={<Dashboard1/>}/>
      <Route path="profile" element={<Profile1/>}/>
      <Route path="marks" element={<Marks/>}/>
      <Route path="/student" element={<Student1/>}/>
      <Route path="*" element={<NotFound1/>}/>
      <Route path="/student/:id" element={<StudentDetailsPage/>}/>
    </Routes>
    </>
  )
}
export default App;