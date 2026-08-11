import {useContext, useState,useEffect} from "react"
import {Link, useNavigate } from "react-router-dom";
import api from "./api/axoisInstance"
import { AuthContext } from "./Context/AuthContext";
function Login(){

    const {login} = useContext(AuthContext);
    const [email,setEmail] =useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async ()=>{
     console.log("LOGIN BUTTON CLICKED");
    const loginRequest={
        email,
        password
    };
    console.log("Email:", email);
    console.log("Password:", password);
    if(loginRequest.email.trim()===""){
        console.log("EMAIL VALIDATION FAILED");
            alert("Email is required");
            return;
        }
        if(loginRequest.password.trim()===""){
            console.log("PASSWORD VALIDATION FAILED");
            alert("Password is Required");
            return;
        }
       try{
        console.log("SENDING REQUEST");
        const response = await api.post("/auth/login",loginRequest);
        console.log("LOGIN RESPONSE:", response.data);
        login(response.data) 
        alert("Login Successful");
        navigate("/dashboard");
       }
       catch(error){
        if(error.response){
            alert(error.response.data.message)
        }
        else{
            alert("unable to connect to server");
        }

       }
}

return (
    <>

    <h2>Login Form</h2>

    <input type="email" placeholder="Enter your registered email " value={email} onChange={(event) =>{setEmail(event.target.value)}}/>
    <input type="password" placeholder="Enter Password " value={password} onChange={(event) =>{setPassword(event.target.value)}}/>


    <p>Email : {email}</p>
    <p>Password : {password}</p>
    <button onClick={handleLogin}>Login</button>

    <p>
        Don't have account? <Link to='/register'>Register</Link>
    </p>
    </>
)
}

export default Login;