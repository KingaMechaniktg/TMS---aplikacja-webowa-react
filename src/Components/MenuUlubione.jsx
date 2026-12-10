import { NavLink } from "react-router";

function MenuUlubione(){
    return (
        <div className="menu-ulubione">
            <NavLink to="/ulubione/moje_ulubione">Moje ulubione</NavLink>
            <NavLink to="/ulubione/inspiracje_ulubione">Inspiracje ulubione</NavLink>
        </div>
    )
}

export default MenuUlubione;