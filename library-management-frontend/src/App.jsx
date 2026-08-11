import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Registration from "./Registration";
import Login from "./Login"
import ProtectedRoute from './ProtectedRoute';
import UserDashboard from "./user/UserDashboard";
import AdminDashboard from "./admin/AdminDashboard";

function App() {
return( 
    <BrowserRouter basename='/library-management-system'>

      <Routes>
          <Route path="/" element={<Login />} />
          <Route path='/register' element={<Registration />}></Route>

          <Route path='/login' element={<Login />}></Route>
         <Route path="/user" element={
            <ProtectedRoute>
             <UserDashboard />
           </ProtectedRoute>
             } />
          <Route path="/admin" element={
                    <ProtectedRoute>
                          <AdminDashboard />
                    </ProtectedRoute>
                 } />
       </Routes>


  </BrowserRouter>
);
}

export default App