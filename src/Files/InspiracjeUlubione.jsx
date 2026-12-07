import { useState } from "react"
import MenuUlubione from "../Components/MenuUlubione"

function InspiracjeUlubione(){
    const[uluInspiracje, setUluInspiracje] = useState(JSON.parse(localStorage.getItem("ulubioneInspiracje")), [])
    
    function usunZUlubionych(id){
        const nowaLista = uluInspiracje.filter(i => i.id !== id)
        setUluInspiracje(nowaLista)
        localStorage.setItem("ulubioneInspiracje", JSON.stringify(nowaLista))
    }
    return(
        <div>
        <MenuUlubione/>
        <div style={{overflowY: "auto", height: "72vh", marginTop: "3vh", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "20px", alignContent: "start"}}>
        {uluInspiracje.map(zdj => (
            <div key={zdj.id} style={{height: "34vh", display: "flex", flexWrap: "wrap", flexDirection: "column", margin: "10px", padding: "10px", border: "2px solid navy", borderRadius: "10px", overflow: "hidden", flexWrap: "nowrap"}}>
                <img src={zdj.urls.small} alt={zdj.alt_description} style={{width: "100%", height: "28vh", objectFit: "cover", borderRadius: "10px"}}/>
                <button onClick={() => usunZUlubionych(zdj.id)} style={{height: "5vh",  marginTop: "1vh", borderRadius: "10px"}}>Usuń z ulubionych</button>
            </div>
        ))}
        {uluInspiracje.length === 0 && (
            <p>Nie masz jeszcze zapisanych inspiracji.</p>
        )}
    </div>
    </div>
    )
}
export default InspiracjeUlubione