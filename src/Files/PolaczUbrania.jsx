import { useState } from "react";
import { NavLink, useOutletContext } from "react-router";
import KartaUbrania from "../Components/KartaUbrania";

function PolaczUbrania(){
    const [wybranyKolor, setWybranyKolor] = useState("czarny")
    const {wybraneUbraniaKolory, setWybraneUbraniaKolory, listaUbran: ubrania} = useOutletContext();
    
    const polaczenia = {
        "beżowy": ["brązowy", "granatowy", "bordowy"],
        "czarny": ["biały", "beżowy", "szary"],
        "szary": ["różowy", "bordowy", "granatowy"],
        "bordowy": ["beżowy", "szary", "brązowy"],
        "brązowy": ["beżowy", "różowy", "zielony"],
        "zielony": ["beżowy", "brązowy", "biały"],
        "różowy": ["szary", "brązowy", "granatowy"],
        "granatowy": ["beżowy", "biały", "różowy"],
        "biały": ["granatowy", "czarny", "zielony"]
    };
    const kodyKolorow = {
        "beżowy": "#D8C3A5",
        "czarny": "#202020",
        "szary": "#999999",
        "bordowy": "#722F37",
        "brązowy": "#795548",
        "zielony": "#899781",
        "różowy": "#E69DB5",
        "granatowy": "#233451",
        "biały": "#FFFFFF"
    };
    const pasujaceUbrania = ubrania.filter(u =>
        u.kolor === wybranyKolor ||
        polaczenia[wybranyKolor].includes(u.kolor)
    );
        const grupy = [
        { pozycja: "gora", nazwa: "Góra" },
        { pozycja: "dol", nazwa: "Dół" },
        { pozycja: "prawo", nazwa: "Odzież dodatkowa" }
    ];

    return (
        <div className="polacz-ubrania">
            <div className="panel-polaczen">
                <div className="wybor-kolorow">
                    {Object.keys(kodyKolorow).map(kolor => (
                        <button key={kolor} className={`kolko-koloru ${wybranyKolor === kolor ? "wybrany" : "" }`} style={{backgroundColor: kodyKolorow[kolor]}} onClick={() => setWybranyKolor(kolor)} title={kolor} aria-label={kolor} aria-pressed={wybranyKolor === kolor}/>
                    ))}
                </div>
                <NavLink to="/znajdz_polaczenie/mysle" className="przycisk-polaczen">Ułóż stylizację</NavLink>
            </div>

            <p className="informacja-o-kolorze">Wybrany kolor: <strong>{wybranyKolor}</strong></p>
            
            <div className="lista-polaczen">
                {grupy.map(grupa => {
                    const ubraniaGrupy = pasujaceUbrania.filter(u => u.wyswietlanie === grupa.pozycja);

                    return (
                        <div key={grupa.pozycja} className="kategoria-ubran">

                            <div className="naglowek-kategorii">
                                <h2>{grupa.nazwa}</h2>
                                <span>{ubraniaGrupy.length} szt.</span>
                            </div>

                            {ubraniaGrupy.length > 0 ? (
                                <div className="ubrania-kategorii">
                                    {ubraniaGrupy.map(ubranie => (
                                        <KartaUbrania key={ubranie.id} ubranie={ubranie} wybraneUbrania={wybraneUbraniaKolory} setWybraneUbrania={setWybraneUbraniaKolory}/>
                                    ))}
                                </div>) : (<p>Brak pasujących ubrań.</p>)}
                        </div>
                    )})}
            </div>

        </div>
    )
}

export default PolaczUbrania;