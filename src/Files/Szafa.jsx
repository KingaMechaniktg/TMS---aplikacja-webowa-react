import { NavLink, useOutletContext } from "react-router";
import UbraniaZKategorii from "../Components/UbraniaZKategorii";
import ubrania from "./ubrania";

function Szafa({}){
    const kategorie = [...new Set(ubrania.map(u => u.kategoria))];
    const {wybraneUbrania, setWybraneUbrania} = useOutletContext();
    return(<div style={{marginTop: "2vh"}}>
        <NavLink to="/szafa/mysle" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px", float: "right", marginTop: "-55px"})}>Dobierz stylizację</NavLink>
        <NavLink to="/szafa/filtry" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px", float: "left", marginTop: "-55px"})}>Filtruj</NavLink>
        <div style={{height: "72vh", overflowY: "auto"}}>
            {kategorie.map(k => (
                <UbraniaZKategorii key={k} kategoria={k}  wybraneUbrania={wybraneUbrania} setWybraneUbrania={setWybraneUbrania}/>
            ))}
        </div>
        
    </div>)
}
export default Szafa;