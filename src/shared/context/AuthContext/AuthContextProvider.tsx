import { useState, type ReactNode } from "react"
import { authContext } from "./AuthContext"
import { useQueryClient } from "@tanstack/react-query";

export default function AuthContextProvider({ children }: { children: ReactNode }) {

  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const queryClient = useQueryClient()

  function login(token: string) {
    setToken(token)
    localStorage.setItem("token", token)
  }

  function logout() {
    setToken(null)
    localStorage.removeItem("token")
    queryClient.clear()
  }

  return (<>
    <authContext.Provider value={{ token, login, logout }}>
      {children}
    </authContext.Provider>

  </>
  )

}
