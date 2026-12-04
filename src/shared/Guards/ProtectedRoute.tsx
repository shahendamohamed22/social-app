import { useContext, useEffect, type ReactNode } from "react"
import { authContext } from "../context/AuthContext/AuthContext"
import { Navigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode";

export default function ProtectedRoute({ children }: { children: ReactNode }) {

    const { token, logout } = useContext(authContext)

    const isExpired = isTokenExpired(String(token))

    useEffect(() => {
        if (token && isExpired) {
            logout()
        }
    }, [token, isExpired , logout])

    if (!token || isExpired) {
        return <Navigate to={"/auth/login"} replace />
    }

    return (
        children
    )
}

// TO CHECK TOKEN IS EXPIRED OR NOT 
function isTokenExpired(token: string) {
    try {
        const { exp } = jwtDecode(token);
        const isExpired = Date.now() / 1000 > exp!
        return isExpired

    } catch {
        return true
    }
}
