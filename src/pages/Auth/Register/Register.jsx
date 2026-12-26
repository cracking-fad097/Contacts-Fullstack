import { useState } from "react"

export const Register = () => {
    const [name, setName] = useState("User")
    const [email, setEmail] = useState("cracking097@gmail.com")
    const [password, setPassword] = useState("egor1234!")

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
        <input type="text" name="name" value={name} onChange={handleInputChange}/>
        <input type="email" name="email" value={email} onChange={handleInputChange}/>
        <input type="text" name="password" value={password} onChange={handleInputChange}/>
        <button type="submit">Register</button>
    </form>
}

// import { useState } from 'react'
// import { useEffect } from 'react'
// import { FaEye } from "react-icons/fa";
// import { LuEyeClosed } from "react-icons/lu";
// import styles from "./Register.module.css"
// import { Link } from 'react-router-dom'
// import { useDispatch } from 'react-redux';
// import { register } from '../../redux/auth/authOperations';

// export const Register = () => {
//     const [name, setName] = useState("Vsevolod")
//     const [email, setEmail] = useState("mogutnevich@gmail.com")
//     const [password, setPassword] = useState("seva1234!")
//     const [type, setType] = useState(false)

//     const dispatch = useDispatch()
//     const handleSubmit = (event) => {
//         event.preventDefault()
//         dispatch(register({name, email, password}))
//     }

//     const handleInputChange = (event) => {
//         const {value, placeholder} = event.target
//         switch(placeholder) {
//             case 'Enter your name':
//                 setName(value)
//                 break
//             case 'Enter your email':
//                 setEmail(value)
//                 break
//             case 'Enter your password':
//                 setPassword(value)
//                 break
//             default:
//                 break
//         }
//     }

//     const handleTypeChange = () => {
//         if(type === false) {
//             setType(true)
//         } else {
//             setType(false)
//         }
//     }

//     return <>
//         <form className={styles.form} onSubmit={handleSubmit}>
//             <h1>Register</h1>
//             <label>
//                 Name
//                 <input type="text" placeholder="Enter your name" value={name} onChange={handleInputChange} className={styles.input}/>
//             </label>
//             <label>
//                 Email
//                 <input type="email" placeholder="Enter your email" value={email} onChange={handleInputChange} className={styles.input}/>
//             </label>
//             <div className={styles.showContainer}>
//                 <label>
//                     Password
//                     <input type={type?"text":"password"} placeholder="Enter your password" value={password} onChange={handleInputChange} className={styles.showInput}/>
//                 </label>
//                 <button type="button" onClick={handleTypeChange} className={styles.showButton}>{type?<FaEye size={26}/>:<LuEyeClosed size={26}/>}</button>
//             </div>
//             <button type="submit" className={styles.submitButton}>Register</button>
//             <Link to="/Login" className={styles.extraLink}>Already have an account?</Link>
//         </form>
//     </>
// }