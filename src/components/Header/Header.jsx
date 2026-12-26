import { NavLink } from "react-router-dom"
import authNav from "../../data/authNav.json"
import mainNav from "../../data/mainNav.json"


export const Header = () => {
    return <header>
        <nav>
            {mainNav.map(({id, name, href}) => <NavLink key={id} to={href}>{name}</NavLink>)}
            {authNav.map(({id, name, href}) => <NavLink key={id} to={href}>{name}</NavLink>)}
        </nav>
    </header>
}