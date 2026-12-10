import { useState } from "react";
import { useOutletContext } from "react-router";

function Mysle({zrodlo}){
    const kontekst = useOutletContext();
    const { mojeUlubioneStylizacje, setMojeUlubioneStylizacje} = kontekst;
    const wybraneUbrania = zrodlo === "szafa" ? kontekst.wybraneUbrania : kontekst.wybraneUbraniaKolory;
    const setWybraneUbrania = zrodlo === "szafa" ? kontekst.setWybraneUbrania : kontekst.setWybraneUbraniaKolory;
    const [indexDol, setIndexDol] = useState(0)
    const [indexGora, setIndexGora] = useState(0)
    const [indexPrawo, setIndexPrawo] = useState(0)
    const gora = wybraneUbrania.filter(g => g.wyswietlanie === "gora")
    const dol = wybraneUbrania.filter(d => d.wyswietlanie === "dol")
    const prawo = wybraneUbrania.filter(p => p.wyswietlanie === "prawo")
    const idStylizacji = `${gora[indexGora]?.id}-${dol[indexDol]?.id}-${prawo[indexPrawo]?.id}`;
    const aktualnaStylizacja = {
        id: idStylizacji,
        gora: gora[indexGora] || null,
        dol: dol[indexDol] || null,
        prawo: prawo[indexPrawo] || null
    };
    function dodaj_moja_ulubiona_stylizacje() {
        const nowaLista = mojeUlubioneStylizacje.some(u => u.id === idStylizacji)? mojeUlubioneStylizacje.filter(u => u.id !== idStylizacji): [...mojeUlubioneStylizacje, aktualnaStylizacja];
        setMojeUlubioneStylizacje(nowaLista);
    }
    function wyczyscUbrania(){
        setWybraneUbrania([]);
        setIndexGora(0);
        setIndexDol(0);
        setIndexPrawo(0);
    }
    function wczensniej(setIndex, dlugosc){
        setIndex(index => (index + dlugosc - 1) % dlugosc);
    }
    function kolejny(setIndex, dlugosc){
         setIndex(index => (index + 1) % dlugosc);
    }
    const grupy = [
        {
            nazwa: "Góra",
            pozycja: "gora",
            ubrania: gora,
            index: indexGora,
            setIndex: setIndexGora
        },
        {
            nazwa: "Dół",
            pozycja: "dol",
            ubrania: dol,
            index: indexDol,
            setIndex: setIndexDol
        },
        {
            nazwa: "Odzież dodatkowa",
            pozycja: "prawo",
            ubrania: prawo,
            index: indexPrawo,
            setIndex: setIndexPrawo
        }
    ];

    const aktywneGrupy = grupy.filter(g => g.ubrania.length > 0);

    return (
        <div className="mysle">
            <h2>Dobierz końcową stylizację</h2>
            <div className="przyciski-mysle">
                {wybraneUbrania.length > 0 && (
                    <button className="wyczysc-stylizacje" onClick={wyczyscUbrania}>Usuń wszystko</button>
                )}

                {aktywneGrupy.length >= 2 && (
                    <button className="serce-stylizacji" onClick={dodaj_moja_ulubiona_stylizacje} aria-label="Zmień status ulubionej stylizacji"> {mojeUlubioneStylizacje.some(u => u.id === idStylizacji ) ? "♥" : "♡"} </button>
                )}
            </div>

            {aktywneGrupy.length >= 2 ? (
                <div className="tworzona-stylizacja">
                    {aktywneGrupy.map(g => (
                        <div className={`grupa-stylizacji ${g.pozycja}`} key={g.nazwa}>
                            <h3>{g.nazwa}</h3>
                            <div className="zdjecie-stylizacji">
                                <img src={g.ubrania[g.index].url_zdjecia} alt={g.ubrania[g.index].alt} />
                                {g.ubrania.length > 1 && (
                                    <>
                                        <button className="strzalka poprzednie" onClick={() => wczensniej(g.setIndex, g.ubrania.length )} aria-label={`Poprzednie ubranie: ${g.nazwa}`}>«</button>
                                        <button className="strzalka nastepne" onClick={() => kolejny(g.setIndex,g.ubrania.length)} aria-label={`Następne ubranie: ${g.nazwa}`}>»</button>
                                    </>
                                )}
                            </div>

                            <p className="licznik-stylizacji">{g.index + 1} / {g.ubrania.length} </p>

                        </div>
                    ))}
                </div>) : (<p className="pusta-stylizacja">Wybierz ubrania z przynajmniej dwóch grup, aby stworzyć stylizację.</p>)}
        </div>
    );
}

export default Mysle;