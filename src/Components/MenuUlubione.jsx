import { NavLink } from "react-router"

function MenuUlubione(){
    return(<div>
        <NavLink to="/ulubione/moje_ulubione" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Moje ulubione</NavLink>
        <NavLink to="/ulubione/inspiracje_ulubione" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Inspiracje ulubione</NavLink>
    </div>)
}
export default MenuUlubione