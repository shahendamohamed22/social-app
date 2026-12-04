import { useContext, type ReactNode } from "react"
import { authContext } from "../context/AuthContext/AuthContext"
import { Navigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode";

export default function ProtectedRoute({ children }: { children: ReactNode }) {

    const { token, logout } = useContext(authContext)

    if (!token) {
        return <Navigate to={"/auth/login"} replace />
    }

    const decoded = jwtDecode(String(token));

    const isExpired = Date.now() / 1000 > decoded.exp!

    if (isExpired) {
        logout()
        return <Navigate to={"/auth/login"} replace />
    }

    return (
        children
    )
}
