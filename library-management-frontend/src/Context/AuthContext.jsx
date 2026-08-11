import { createContext,useState,useEffect} from "react";

const AuthContext = createContext();

function AuthProvider({children}) {

    const [user,setUser] =useState({
        email:null,
        accessToken:null,
        refreshToken:null,
        role:null
    });

    useEffect (()=> {
        const accessToken = localStorage.getItem("accessToken");
        const refreshToken = localStorage.getItem("refreshToken");
        const email = localStorage.getItem("email");
        const role = localStorage.getItem("role");

        if(accessToken){
            setUser({
            email,
            accessToken,
            refreshToken,
            role
        });
        }

    },[]);

    const login = (userData) =>{
         localStorage.setItem("accessToken", userData.accessToken);
         localStorage.setItem("refreshToken", userData.refreshToken);
         localStorage.setItem("email", userData.email);
         localStorage.setItem("role", userData.role);
        setUser({
            email: userData.email,
            accessToken: userData.accessToken,
            refreshToken: userData.refreshToken,
            role: userData.role
        });
    }

    const logout = () =>{
        localStorage.removeItem("accessToken");
         localStorage.removeItem("refreshToken");
        localStorage.removeItem("email");
        localStorage.removeItem("role");
        setUser({
            email: null,
            accessToken:null,
            refreshToken:null,
            role: null
        });
    }
    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );

}

export { AuthContext, AuthProvider };