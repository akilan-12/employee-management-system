import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEmployee } from "../services/EmployeeService";

function AddEmployee(){

    const [name,setName]=useState("");
    const [dept,setDept]=useState("");
    const [email,setEmail]=useState("")
    const navigate=useNavigate();

    const saveEmployee = async () => {

   if(!name || !dept || !email){
      alert("All fields are required");
      return;
   }

   const employee = {
      name,
      dept,
      email
   };

   await addEmployee(employee);

   navigate("/");
};

    return(
        <div className="container mt-4">
            <h2>Add Employee</h2>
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
                <label className="form-label">Department</label>

                 <input 
                  type="text"
                  className="form-control"
                  value={dept}
                  onChange={(e)=>
                setDept(e.target.value)
            }/>
            </div>

            <div className="mb-3">
                <label className="form-label">Email</label>

                 <input 
                type="email"
                className="form-control"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
            />
            </div>

           
            <button className="btn btn-success"
            onClick={saveEmployee}>Save Employee</button>
        </div>
    )
}
export default AddEmployee;