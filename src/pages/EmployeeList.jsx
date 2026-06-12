import { useEffect, useState } from "react";
import { getEmployees,deleteEmployee } from "../services/EmployeeService";
import { Link } from "react-router-dom";

function EmployeeList(){

    const [employees,setEmployees]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);
    const [search,setSearch]=useState("");

    const loadEmployees=async()=>{
        try{
             const response=await getEmployees();
             setEmployees(response.data);
        }catch(err){
            setError("Failed to load employees")
        }
        finally{
            setLoading(false);
        }  
    }
    useEffect(()=>{
        loadEmployees();
    },[]);

    if(loading){
        return <h2>Loading Employees....</h2>
    }
    if(error){
        return <h2>{error}</h2>
    }
    if(employees.length===0){
        return(
            <h2>No Employees Found</h2>
        );
    }

    const removeEmployee=async(id)=>{
        
        const confirmDelete=
        window.confirm("Delete Employee?");

        if(!confirmDelete){
            return;
        }
        await deleteEmployee(id);
        loadEmployees();
}; 

    const filteredEmployees=employees.filter(emp=>emp.name
        .toLowerCase().includes(search.toLowerCase())
    );
  
return(
    <div className="container mt-4">
        <h2>Employees</h2>
        <div className="mb-3">
            <label className="form-label">
                Search Employee
            </label>
        </div>
        <div className="mb-3">
            <input 
            type="text" 
            placeholder="Search Employee" 
            value={search} 
            onChange={(e)=>
              setSearch(e.target.value)}
            />
        </div>
        
        <table className="table table-striped table-bordered">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Email</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {filteredEmployees.map((emp)=>(
                    <tr key={emp.id}>
                        <td>{emp.name}</td>
                        <td>{emp.dept}</td>
                        <td>{emp.email}</td>
                        <td> 
                            <Link to={`/edit/${emp.id}`}>
                            <button className="btn btn-warning btn-sm me-2">
                                Edit
                            </button>
                        </Link>

                        <button className="btn btn-danger btn-sm"
                         onClick={()=>removeEmployee(emp.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                ))}
            </tbody>
        </table>

         <Link to="/add">
           <button className="btn btn-success">Add Employee</button>
        </Link>
    </div>
);
}

export default EmployeeList;