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
        return <Loader />;
    }
    if (blad) {
        return (
            <div style={{textAlign: "center", padding: "30px"}}>
                <h2>Nie udało się pobrać danych</h2>
                <p>{blad}</p>
                <button onClick={() => setPonowienie(p => p + 1)} style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white",  border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', margin: "3px"})}>
                    Spróbuj ponownie
                </button>
            </div>
        );
    }
    if (zdjecia.length === 0) {
        return <h2>Nie znaleziono inspiracji.</h2>;
    }
    return(<div style={{overflowY: "auto", height: "75vh", marginBottom: "2vh", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "20px", padding: "20px", alignContent: "start"}}>
        {zdjecia.map(zdj =>(
            <div  key={zdj.id} style={{height: "32vh", display: "flex", flexWrap: "wrap", flexDirection: "column", margin: "10px", padding: "13px", border: "2px solid navy", borderRadius: "10px", overflow: "hidden", flexWrap: "nowrap"}}>
                <img src={zdj.urls.small}alt={zdj.alt_description} style={{maxHeight:"28vh", borderRadius: "10px", width: "100%", objectFit: "cover", borderRadius: "10px"}}/>
                <button onClick={() => dodajDoUlubionych(zdj)} style={{height: "50px", width: "50px",  fontSize: "30px", borderRadius: "50%", marginTop: "-50px", marginRight: "10px", border:"1px solid black"}}>
                    {uluInspiracje.some(element => element.id === zdj.id) ? "♥" : "♡"}
                </button>
            </div>
        ))}
        
    </div>)
}
export default Inspiracje;