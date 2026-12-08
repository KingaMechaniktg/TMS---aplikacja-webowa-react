import { useOutletContext } from "react-router";
import KartaUbrania from "./KartaUbrania";

function UbraniaZKategorii({kategoria, wybraneUbrania, setWybraneUbrania}){
    const { listaUbran: ubrania } = useOutletContext();
    const fragment_garderoby = ubrania.filter(
        u => u.kategoria === kategoria
    );

    return (
        <div style={{marginBottom: "15px"}}>
            <p>{kategoria}</p>

            <div style={{overflowX: "auto", overflowY: "hidden", overscrollBehaviorX: "contain", backgroundColor: "navy", width: "100%", height: "40vh",display: "flex", gap: "10px" }}>
                {fragment_garderoby.map(u => (
                    <KartaUbrania
                        key={u.id}
                        ubranie={u}
                        wybraneUbrania={wybraneUbrania}
                        setWybraneUbrania={setWybraneUbrania}
                    />
                ))}
            </div>
        </div>
    );
}

export default UbraniaZKategorii;