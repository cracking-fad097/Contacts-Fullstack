import { useState } from "react"
import { Link } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";


export const Register = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isShowPass, setIsShowPass] = useState(false)

    const handleShowPass = () => {
        setIsShowPass(!isShowPass)
    } 

    const handleInputChange = (event) => {
        const {value, name} = event.target
        switch(name) {
            case 'name':
                setName(value)
                break
            case 'email':
                setEmail(value)
                break
            case 'password':
                setPassword(value)
                break
        }
    }

    return <form>
        <h1>Register</h1>
        <input type="text" name="name" value={name} onChange={handleInputChange} placeholder="Name"/>
        <input type="email" name="email" value={email} onChange={handleInputChange} placeholder="Email"/>
        <div>
            <input type={isShowPass?"text":"password"} name="password" value={password} onChange={handleInputChange} placeholder="Password"/>
            <button type="button" onClick={handleShowPass}>
                {isShowPass?<FaEye size={20} />:<LuEyeClosed size={20} />}
            </button>
        </div>
        <button type="submit">Register</button>
        <Link to="/Login">Already have an account?</Link>
    </form>
}