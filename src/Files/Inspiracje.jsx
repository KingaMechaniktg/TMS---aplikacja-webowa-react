import { useEffect, useState } from "react";
import Loader from "../Components/Loader";
import { useOutletContext } from "react-router";

function Inspiracje(){
    const[zdjecia, setZdjecia] = useState([])
    const {uluInspiracje, setUluInspiracje} = useOutletContext();    
    const [ladowanie, setLadowanie] = useState(true)
    const [blad, setBlad] = useState("");
    const [ponowienie, setPonowienie] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        setLadowanie(true);
        setBlad("");
        const timeout = setTimeout(() => {
            controller.abort();
            setBlad("Przekroczono czas oczekiwania na odpowiedź.");
            setLadowanie(false);
        }, 10000);
        fetch(
            "/api/unsplash/search/photos?query=outfit%20inspiration%20women%20classic%20europe&per_page=30&orientation=portrait",
            { signal: controller.signal }
        ).then(odpowiedz => {
            if (!odpowiedz.ok) {
                throw new Error("Błąd serwera: " + odpowiedz.status);
            }
            return odpowiedz.json();
        }).then(dane => {
            if (!controller.signal.aborted) {
                setZdjecia(dane.results);
            }
        }).catch(blad => {
            if (controller.signal.aborted) {return;}
            setBlad("Nie udało się pobrać inspiracji.");
        }).finally(() => {
            clearTimeout(timeout);
            if (!controller.signal.aborted) {
                setLadowanie(false);
            }
        });
        controller.signal.addEventListener("abort", () => {
            clearTimeout(timeout);
        });
        return () => {
            clearTimeout(timeout);
            controller.abort();
        };
    }, [ponowienie]);
    function dodajDoUlubionych(zdjecie) {
        const nowaLista = uluInspiracje.some(u => u.id === zdjecie.id)? uluInspiracje.filter(u => u.id !== zdjecie.id): [...uluInspiracje, zdjecie];
        setUluInspiracje(nowaLista);
    }

    
    if(ladowanie){
        return <Loader/>;
    }

    if(blad){
        return (
            <div className="blad-inspiracji">
                <h2>Nie udało się pobrać danych</h2>
                <p>{blad}</p>

                <button className="ponow-inspiracje" onClick={() => setPonowienie(p => p + 1)} > Spróbuj ponownie </button>
            </div>
        );
    }

    if(zdjecia.length === 0){
        return <h2>Nie znaleziono inspiracji</h2>
    }

    return (
        <div className="inspiracje">
            <div className="lista-inspiracji">
                {zdjecia.map(zdj => (
                    <div key={zdj.id} className="karta-inspiracji">
                        <img src={zdj.urls.small}alt={zdj.alt_description}/>
                        <button className="serce-inspiracji" onClick={() => dodajDoUlubionych(zdj)} aria-label="Zmień status ulubionej inspiracji" >{uluInspiracje.some(element => element.id === zdj.id) ? "♥" : "♡"}</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Inspiracje;