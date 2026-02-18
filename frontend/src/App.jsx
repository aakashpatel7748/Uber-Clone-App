import Start from "./pages/Start"
import Login from "./pages/UserLogin"
import Signup from "./pages/UserSignup"
import CaptainLogin from "./pages/CaptainLogin"
import CaptainSignup from "./pages/CaptainSignup"
import { Route, Routes } from "react-router-dom"
import { useContext } from "react"
import { UserDataContext } from "./context/UserContext"
import Home from "./pages/Home"
import UserProtactwrapper from "./pages/UserProtactwrapper"
import UserLogout from "./pages/UserLogout"
import CaptainHome from "./pages/CaptainHome"
import CaptainProtactwrapper from "./pages/CaptainProtactwrapper"
import Riding from "./pages/Riding"
import CaptainRiding from "./pages/CaptainRiding"

const App = () => {
  const data = useContext(UserDataContext)
  console.log(data)
  return (
    <Routes>
      <Route path="/" element={<Start />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/riding" element={<Riding />} />
      <Route path="/captain-login" element={<CaptainLogin />} />
      <Route path="/captain-signup" element={<CaptainSignup />} />
      <Route path="/home" element={<UserProtactwrapper><Home /></UserProtactwrapper>} />
      <Route path="/user/logout" element={<UserProtactwrapper><UserLogout /></UserProtactwrapper>} />
      <Route path="/captain-home" element={<CaptainProtactwrapper><CaptainHome /></CaptainProtactwrapper>} />
      <Route path="/captain-riding" element={<CaptainProtactwrapper><CaptainRiding /></CaptainProtactwrapper>} />
    </Routes>
  )
}

export default App