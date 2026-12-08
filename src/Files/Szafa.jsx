import { NavLink, useOutletContext } from "react-router";
import UbraniaZKategorii from "../Components/UbraniaZKategorii";

function Szafa(){
    const {
        wybraneUbrania,
        setWybraneUbrania,
        listaUbran: ubrania
    } = useOutletContext();

    const kategorie = [...new Set(ubrania.map(u => u.kategoria))];

    return (
        <div className="szafa">
            <div className="przyciski-szafy">
                <NavLink to="/szafa/filtry">
                    Filtruj
                </NavLink>

                <NavLink to="/szafa/mysle">
                    Dobierz stylizację
                </NavLink>
            </div>

            <div className="kategorie-szafy">
                {kategorie.map(k => (
                    <UbraniaZKategorii
                        key={k}
                        kategoria={k}
                        wybraneUbrania={wybraneUbrania}
                        setWybraneUbrania={setWybraneUbrania}
                    />
                ))}
            </div>
        </div>
    )
}

export default Szafa;