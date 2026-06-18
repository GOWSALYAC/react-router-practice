import { useParams } from "react-router-dom";

function Student() {

  const { id } = useParams();

  return (
    <>
      <h1>Student ID : {id}</h1>
    </>
  );
}

export default Student;