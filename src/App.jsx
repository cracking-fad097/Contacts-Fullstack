import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout/Layout.jsx"
import { Home } from "./pages/Home/Home.jsx"
import { Register } from "./pages/Auth/Register/Register.jsx"
import { Login } from "./pages/Auth/Login/Login.jsx"
import { Contacts } from "./pages/Contacts/Contacts.jsx";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Home />}></Route>
        <Route path="/Register" element={<Register />}></Route>
        <Route path="/Login" element={<Login />}></Route>
        <Route path="/Contacts" element={<Contacts />}></Route>
      </Route>
    </Routes>
  )
}

export default App