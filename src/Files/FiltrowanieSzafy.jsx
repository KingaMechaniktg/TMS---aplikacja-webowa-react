import { useState } from "react";
import { NavLink, useOutletContext } from "react-router"; 
import KartaUbrania from "../Components/KartaUbrania";

function FiltrowanieSzafy(){
    const {wybraneUbrania, setWybraneUbrania, listaUbran: ubrania} = useOutletContext();
    const [szukanaFraza, setSzukanaFraza] = useState("");
    const [kategoria, setKategoria] = useState("");
    const [kolor, setKolor] = useState("");
    const [sezon, setSezon] = useState("");
    const kategorie = [...new Set(ubrania.map(u => u.kategoria))];
    const kolory = [...new Set(ubrania.map(u => u.kolor))];

    const sezony = {
        "wiosna": "Wiosna",
        "lato": "Lato",
        "jesien": "Jesień",
        "zima": "Zima"
    };

    const przefiltrowaneUbrania = ubrania.filter(u =>
        u.alt.toLowerCase().includes(szukanaFraza.trim().toLowerCase()) &&
        (kategoria === "" || u.kategoria === kategoria) &&
        (kolor === "" || u.kolor === kolor) &&
        (sezon === "" || u.sezon.includes(sezon))
    );

    function wyczyscFiltry(){
        setSzukanaFraza("");
        setKategoria("");
        setKolor("");
        setSezon("");
    }
    return (
        <div className="filtrowanie-szafy">
            <NavLink to="/" className="powrot-do-szafy">← Wróć do szafy</NavLink>
            <h2>Przeglądaj garderobę</h2>
            <div className="filtry-szafy">
                <input type="search" placeholder="Szukaj ubrania..." value={szukanaFraza} onChange={e => setSzukanaFraza(e.target.value)} aria-label="Szukaj ubrania" />
                <select value={kategoria} onChange={e => setKategoria(e.target.value)} aria-label="Kategoria" >
                    <option value="">Wszystkie kategorie</option>
                    {kategorie.map(k => (
                        <option key={k} value={k}>{k}</option>
                    ))}
                </select>

                <select onChange={e => setKolor(e.target.value)} aria-label="Kolor" >
                    <option value="">Wszystkie kolory</option>
                    {kolory.map(k => (
                        <option key={k} value={k}>{k}</option>
                    ))}
                </select>

                <select value={sezon} onChange={e => setSezon(e.target.value)}  aria-label="Sezon">
                    <option value="">Wszystkie sezony</option>
                    {Object.keys(sezony).map(s => (
                        <option key={s} value={s}>{sezony[s]}</option>
                    ))}
                </select>
  
                <button onClick={wyczyscFiltry}>Wyczyść filtry</button>
            </div>
            <div className="podsumowanie-filtrowania">
                <p>Znaleziono ubrań: {przefiltrowaneUbrania.length}</p>
                <NavLink to="/szafa/mysle"className="przycisk-polaczen">Dobierz stylizację</NavLink>
            </div>

            <div className="wyniki-szafy">
                {przefiltrowaneUbrania.length === 0 && (
                    <p className="brak-wynikow">Nie znaleziono pasujących ubrań.</p>
                )}
                {przefiltrowaneUbrania.map(u => (
                    <div key={u.id} className="wynik-filtrowania">
                        <KartaUbrania ubranie={u}  wybraneUbrania={wybraneUbrania} setWybraneUbrania={setWybraneUbrania}/>
                        <NavLink to={`/szafa/edytuj/${u.id}`}className="edytuj-ubranie">✎ Edytuj</NavLink>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FiltrowanieSzafy;