import { Route,Routes,BrowserRouter } from "react-router-dom";

import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import Navbar from "./components/Navbar";

function App(){
  return(
    <BrowserRouter>
    <Navbar />
    <Routes>

      <Route
      path="/"
      element={<EmployeeList />}
      />

      <Route
      path="/add" 
      element={<AddEmployee />}
      />

      <Route
      path="/edit/:id"
      element={<EditEmployee />}
      />

    </Routes>

    </BrowserRouter>
  );
}

export default App;