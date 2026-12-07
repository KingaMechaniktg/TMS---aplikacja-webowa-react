import { useState } from "react";
import { NavLink } from "react-router";

function Menu(){
    const [menuOtwarte, setMenuOtwarte] = useState(false);

    const podstrony = [
        {sciezka: "/", nazwa: "Szafa"},
        {sciezka: "/ulubione", nazwa: "Ulubione"},
        {sciezka: "/inspiracje", nazwa: "Inspiracje"},
        {sciezka: "/polaczenia_kolorystyczne", nazwa: "Kolorystyka"},
        {sciezka: "/znajdz_polaczenie", nazwa: "Znajdź połączenie"}
    ];

    return (
        <div>
            <button
                className="przycisk-menu"
                onClick={() => setMenuOtwarte(otwarte => !otwarte)}
                aria-label={menuOtwarte ? "Zamknij menu" : "Otwórz menu"}
                aria-expanded={menuOtwarte}
            >
                {menuOtwarte ? "✕" : "☰"}
            </button>

            {menuOtwarte && (
                <>
                    <div
                        className="tlo-menu"
                        onClick={() => setMenuOtwarte(false)}
                    />

                    <div className="panel-menu">
                        {podstrony.map(podstrona => (
                            <NavLink
                                key={podstrona.sciezka}
                                to={podstrona.sciezka}
                                className="link-menu"
                                onClick={() => setMenuOtwarte(false)}
                            >
                                {podstrona.nazwa}
                            </NavLink>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default Menu;