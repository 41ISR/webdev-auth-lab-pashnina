import { useNavigate } from "react-router-dom"
import { useUserStore } from "../store/useUserStore"
import { useEffect } from "react"

const Logout = () => {
    const navigate = useNavigate()
    const clearSession = useUserStore(state => state.clearSession)
    useEffect(() => {
        clearSession()
        navigate("/")
    }, [])
    return <></>
}

export default Logout
