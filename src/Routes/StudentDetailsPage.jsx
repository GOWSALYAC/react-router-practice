import { useParams } from "react-router-dom";
function StudentDetailsPage() {
  const { id } = useParams();
  return (
    <h1>Student ID : {id}</h1>
  );
}

export default StudentDetailsPage;