import { useEffect, useState } from "react";
import Loader from "../Components/Loader";

function Inspiracje(){
    const[zdjecia, setZdjecia] = useState([])
    const [uluInspiracje, setUluInspiracje] = useState(JSON.parse(localStorage.getItem('ulubioneInspiracje')) || [])
    const [ladowanie, setLadowanie] = useState(true)
    useEffect(() => {
        setLadowanie(true)
        fetch("/api/unsplash/search/photos?query=outfit%20inspiration%20women%20classic%20europe&per_page=30&orientation=portrait").then(odpowiedz => {
            if (!odpowiedz.ok) {
                throw new Error("Błąd API");
            }
            return odpowiedz.json();
        })
        .then(dane => {setZdjecia(dane.results);})
        .catch(blad => console.error(blad))
        .finally(() => setLadowanie(false));

    },[])
    function dodajDoUlubionych(zdjecie) {
        const nowaLista = uluInspiracje.some(u => u.id === zdjecie.id)? uluInspiracje.filter(u => u.id !== zdjecie.id): [...uluInspiracje, zdjecie];
        setUluInspiracje(nowaLista);
        localStorage.setItem("ulubioneInspiracje",JSON.stringify(nowaLista));
    }
    if(ladowanie){
        return <Loader />;
    }
    return(<div style={{overflowY: "auto", height: "75vh", marginBottom: "2vh", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "20px", padding: "20px", alignContent: "start"}}>
        {zdjecia.map(zdj =>(
            <div  key={zdj.id} style={{height: "28vh", display: "flex", flexWrap: "wrap", flexDirection: "column", margin: "10px", padding: "10px", border: "2px solid navy", borderRadius: "10px", overflow: "hidden", flexWrap: "nowrap"}}>
                <img src={zdj.urls.small}alt={zdj.alt_description} style={{maxHeight:"28vh", borderRadius: "10px", width: "100%", objectFit: "cover", borderRadius: "10px"}}/>
                <button onClick={() => dodajDoUlubionych(zdj)} style={{height: "50px", width: "50px",  fontSize: "30px", borderRadius: "50%", marginTop: "-50px", marginRight: "10px", border:"1px solid black"}}>
                    {uluInspiracje.some(element => element.id === zdj.id) ? "♥" : "♡"}
                </button>
            </div>
        ))}
        
    </div>)
}
export default Inspiracje;