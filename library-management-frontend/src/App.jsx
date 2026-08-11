import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Registration from "./Registration";
import Login from "./Login"
import ProtectedRoutes from './ProtectedRoute';
import UserDashboard from "./user/UserDashboard";
import AdminDashboard from "./admin/AdminDashboard";

function App() {
return( 
    <BrowserRouter>

      <Routes>
          <Route path='/register' element={<Registration />}></Route>

          <Route path='/login' element={<Login />}></Route>
          <Route path="/user/dashboard" element={<UserDashboard />}/> 
          <Route path="/admin/dashboard" element={<AdminDashboard />}/> 

       </Routes>


  </BrowserRouter>
);
}

export default App