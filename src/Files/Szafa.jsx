import { useOutletContext } from "react-router";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import UbraniaZKategorii from "../Components/UbraniaZKategorii";
import ubrania from "./ubrania";

function Szafa({}){
    const kategorie = [...new Set(ubrania.map(u => u.kategoria))];
    const {wybraneUbrania, setWybraneUbrania} = useOutletContext();
    const kolejnosc = ["gora", "dol", "prawo"];
    console.log(kategorie);
console.log(kategorie[0]);
console.log(typeof kategorie[0]);
    return(<div>
       
        

        <div style={{height: "65vh", overflowY: "auto"}}>
            {kategorie.map(k => (
                <UbraniaZKategorii key={k} kategoria={k}  wybraneUbrania={wybraneUbrania} setWybraneUbrania={setWybraneUbrania}/>
            ))}
        </div>
        
    </div>)
}
export default Szafa;