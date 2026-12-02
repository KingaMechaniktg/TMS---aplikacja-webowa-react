import { useState } from "react";
import { NavLink } from "react-router";

function Menu(){
    const [menuOtwarte, setMenuOtwarte] = useState(false);
    
    return (
    <div>
        <div className="male_menu" >
            <input type="button" value="menu" onClick={() => setMenuOtwarte(otwarte => !otwarte)}/>
            <NavLink to="/" style={({isActive}) => ({color: isActive ? "white": "navy", backgroundColor: isActive ? "navy" : "white", border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Szafa</NavLink>
            <NavLink to="/mysle" style={({isActive}) => ({color: isActive ? "white": "navy", backgroundColor: isActive ? "navy" : "white", border: "2px solid navy", padding: '5px', textDecoration: 'none', borderRadius: "5px", margin: "3px"})}>Myśle</NavLink>
            <NavLink to="/ulubione" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Ulubione</NavLink>
            <NavLink to="/inspiracje" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Inspiracje</NavLink>
            <NavLink to="/polaczenia_kolorystyczne" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Kolorystyka</NavLink>
            <NavLink to="/znajdz_polaczenie" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Znajdź połączenie</NavLink>

        </div>
        <div className="duze_menu">
            <NavLink to="/" style={({isActive}) => ({color: isActive ? "white": "navy", backgroundColor: isActive ? "navy" : "white", border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Szafa</NavLink>
            <NavLink to="/mysle" style={({isActive}) => ({color: isActive ? "white": "navy", backgroundColor: isActive ? "navy" : "white", border: "2px solid navy", padding: '5px', textDecoration: 'none', borderRadius: "5px", margin: "3px"})}>Myśle</NavLink>
            <NavLink to="/ulubione" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Ulubione</NavLink>
            <NavLink to="/inspiracje" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Inspiracje</NavLink>
            <NavLink to="/polaczenia_kolorystyczne" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Kolorystyka</NavLink>
            <NavLink to="/znajdz_polaczenie" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>Znajdź połączenie</NavLink>
        </div>
    </div>)
}
export default Menu;