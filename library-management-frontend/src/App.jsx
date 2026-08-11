import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Registration from "./Registration";
import Login from "./Login"
import ProtectedRoutes from './ProtectedRoute';

function App() {
return( 
    <BrowserRouter>

      <Routes>
          <Route path='/register' element={<Registration />}></Route>

          <Route path='/login' element={<Login />}></Route>
     
      </Routes>
  </BrowserRouter>
);
}

export default App