import { useState } from "react";
import { useParams, useOutletContext, useNavigate } from "react-router";

function EdytujUbranie(){
    const { id } = useParams();
    const navigate = useNavigate();
    const { listaUbran, setListaUbran, setWybraneUbrania, setWybraneUbraniaKolory, setMojeUlubioneStylizacje } = useOutletContext();
    const ubranie = listaUbran.find(u => u.id === Number(id));
    const [edytowaneUbranie, setEdytowaneUbranie] = useState(ubranie);
    const [blad, setBlad] = useState("");
    const kategorie = [...new Set(listaUbran.map(u => u.kategoria))];
    const kolory = [...new Set(listaUbran.map(u => u.kolor))];
    const sezony = ["wiosna", "lato", "jesien", "zima"];

    function zmienDane(pole, wartosc){
        setEdytowaneUbranie(obecne => ({...obecne, [pole]: wartosc }));
    }

    function zmienSezon(sezon){
        setEdytowaneUbranie(obecne => ({...obecne, sezon: obecne.sezon.includes(sezon) ? obecne.sezon.filter(s => s !== sezon) : [...obecne.sezon, sezon]}));
    }
    function aktualizujUbranie(u){ 
        return u?.id === edytowaneUbranie.id ? edytowaneUbranie : u; 
    }

    function zapiszZmiany(e){
        e.preventDefault();
        setBlad("");

        if(edytowaneUbranie.alt.trim().length < 3){
            setBlad("Nazwa musi zawierać minimum 3 znaki.");
            return;
        }

        if(edytowaneUbranie.sezon.length === 0){
            setBlad("Wybierz przynajmniej jeden sezon.");
            return;
        }

        setListaUbran(obecne =>
            obecne.map(aktualizujUbranie)
        );

        setWybraneUbrania(obecne =>
            obecne.map(aktualizujUbranie)
        );

        setWybraneUbraniaKolory(obecne =>
            obecne.map(aktualizujUbranie)
        );

        setMojeUlubioneStylizacje(obecne =>
            obecne.map(s => ({
                ...s,
                gora: aktualizujUbranie(s.gora),
                dol: aktualizujUbranie(s.dol),
                prawo: aktualizujUbranie(s.prawo)
            }))
        );
        navigate("/szafa/filtry");
    }

    if(!edytowaneUbranie){
        return <h2>Nie znaleziono ubrania.</h2>;
    }

       return (
        <div className="edycja-ubrania">
            <h2>Edytuj ubranie</h2>
            <div className="panel-edycji">
                <div className="zdjecie-edycji">
                    <img src={edytowaneUbranie.url_zdjecia} alt={edytowaneUbranie.alt}/>
                </div>

                <form onSubmit={zapiszZmiany}>
                    <label htmlFor="nazwa-ubrania">Nazwa ubrania</label>
                    <input id="nazwa-ubrania" value={edytowaneUbranie.alt} onChange={e => zmienDane("alt", e.target.value)} required minLength={3}/>
                    <label htmlFor="kategoria-ubrania">Kategoria</label>
                    <select id="kategoria-ubrania" value={edytowaneUbranie.kategoria} onChange={e => zmienDane("kategoria", e.target.value)}>
                        {kategorie.map(k => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </select>

                    <label htmlFor="kolor-ubrania">Kolor</label>
                    <select id="kolor-ubrania" value={edytowaneUbranie.kolor} onChange={e => zmienDane("kolor", e.target.value)}>
                        {kolory.map(k => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </select>

                    <fieldset className="sezony-edycji">
                        <legend>Sezony</legend>
                        {sezony.map(s => (
                            <label key={s}>
                                <input type="checkbox" checked={edytowaneUbranie.sezon.includes(s)} onChange={() => zmienSezon(s)}/>
                                {s === "jesien" ? "jesień" : s}
                            </label>
                        ))}
                    </fieldset>

                    <label htmlFor="pozycja-ubrania">Pozycja w stylizacji</label>
                    <select id="pozycja-ubrania" value={edytowaneUbranie.wyswietlanie} onChange={e => zmienDane("wyswietlanie", e.target.value)} >
                        <option value="gora">Góra</option>
                        <option value="dol">Dół</option>
                        <option value="prawo">Odzież dodatkowa</option>
                    </select>

                    {blad && <p className="blad-edycji" role="alert">{blad}</p>}

                    <div className="przyciski-edycji">
                        <button type="submit">Zapisz zmiany</button>

                        <button type="button" onClick={() => navigate("/szafa/filtry")}>Anuluj</button>
                    </div>
                </form>

            </div>
        </div>
    );
}

export default EdytujUbranie;