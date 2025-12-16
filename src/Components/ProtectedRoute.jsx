import { Navigate } from "react-router-dom";

//this is a protected route component so that unauthorized users cannot access /hr/dashboard and /employee/dashboard
//each user must authenticate their role to access routes
//if user is not authenticated, they will be redirected to "login"


//this function passes down authentication to local storage both with user role and authentication (through email and pass)
function ProtectedRoute({children, allowedRole}){
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    const userRole = localStorage.getItem("userRole");

    //if user is not authenticated, then redirect back to login page
    if (!isAuthenticated){
        return <Navigate to="/" replace />;
    }
    
    //if authenticated but under the wrong role, then redirect back to login page
    if (allowedRole && userRole !== allowedRole){
        return <Navigate to="/" replace />;
    }
    
    //if user is authenticated under the correct role, show the protected page
    return children;
}

export default ProtectedRoute;