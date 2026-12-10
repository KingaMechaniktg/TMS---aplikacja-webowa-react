import { useOutletContext } from "react-router";
import KartaUbrania from "./KartaUbrania";

function UbraniaZKategorii({kategoria, wybraneUbrania, setWybraneUbrania}){
    const { listaUbran: ubrania } = useOutletContext();
    const fragment_garderoby = ubrania.filter(u => u.kategoria === kategoria);

    return (
        <div className="kategoria-ubran">
            <div className="naglowek-kategorii">
                <h2>{kategoria}</h2>
                <span>{fragment_garderoby.length} szt.</span>
            </div>

            <div className="ubrania-kategorii">
                {fragment_garderoby.map(u => (
                    <KartaUbrania key={u.id} ubranie={u} wybraneUbrania={wybraneUbrania} setWybraneUbrania={setWybraneUbrania}/>
                ))}
            </div>
        </div>
    );
}

export default UbraniaZKategorii;