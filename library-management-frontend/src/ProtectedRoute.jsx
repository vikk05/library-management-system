import { Navigate } from "react-router-dom";
function ProtectedRoutes({children}) {

    const accessToken = localStorage.getItem("accessToken");

    if (!user.accessToken) {
    return <Navigate to="/login" />;
   }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
     }

   return children;
    

}

export default ProtectedRoutes