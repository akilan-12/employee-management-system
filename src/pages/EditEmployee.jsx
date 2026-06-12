import { useState,useEffect } from "react";
import { getEmployeeById,updateEmployee } from "../services/EmployeeService";
import { useNavigate,useParams } from "react-router-dom";

function EditEmployee(){
    const [name,setName]=useState("")
    const [dept,setDept]=useState("")
    const [email,setEmail]=useState("")
    const navigate=useNavigate();
    const {id}=useParams();

    const loadEmployee=async()=>{
    const response=await getEmployeeById(id);
    const emp=response.data;
    setName(emp.name);
    setDept(emp.dept);
    setEmail(emp.email);
}
 useEffect(()=>{
    loadEmployee();
    },[]);
const saveEmployee = async()=>{
    if(!name || !dept || !email){
        alert(
            "All fields are required"
        );
        return;
    }

    const employee = {
        name,
        dept,
        email
    };

    await updateEmployee(
        id,
        employee
    );

    navigate("/");
}
return(
    <div className="container mt-4">
        <h2>Edit employee</h2>
        <div className="mb-3">
            <label className="form-label">
                Name
            </label>
             <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e)=>
                setName(e.target.value)
             }
           />
    </div>
<div className="mb-3">
    <label className="form-label">
        Department
    </label>

    <input
     type="text"
     className="form-control"
     value={dept}
     onChange={(e)=>
     setDept(e.target.value)
   }
/>
</div>

<div className="mb-3">
    <label className="form-label">
        Email
    </label>
    <input
    type="email"
     value={email}
     onChange={(e)=>
     setEmail(e.target.value)
   }
/>
</div>

<button className="btn btn-primary"
onClick={saveEmployee}>Update Employee</button>
</div>
)
}

export default EditEmployee;