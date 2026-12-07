import { useState } from "react"
import MenuUlubione from "../Components/MenuUlubione"

function MojeUlubione(){
    const [mojeUlubioneStylizacje, setMojeUlubioneStylizacje] = useState(JSON.parse(localStorage.getItem('mojeUlubioneStylizacje')) || [])
    return(
        <div>
            <MenuUlubione/>
            <div style={{overflowY: "auto", display: "flex", flexDirection:"row", flexWrap: "wrap", height: "60vh", paddingBottom: "20px", marginTop: "30px"}}>
            {mojeUlubioneStylizacje.map(s => (
                <div key={s.id} style={{marginTop: "10px",display: "flex", flexDirection: "row", height: "50vh", width: "fit-content", marginRight:"30px", border: "2px solid navy", borderRadius: "10px", padding: "10px", margin: "auto", marginBottom: "30px"}}>
                    <div style={{display: "flex", flexDirection: "column", height: "30vh"}}>
                    {s.gora && (
                        <img src={s.gora.url_zdjecia} alt={s.gora.alt} style={{height: "25vh"}}/>
                    )}

                    {s.dol && (
                        <img src={s.dol.url_zdjecia} alt={s.dol.alt} style={{height: "25vh"}}/>
                    )}
                    </div>

                    {s.prawo && (
                        <img src={s.prawo.url_zdjecia} alt={s.prawo.alt} style={{height: "50vh"}}/>
                    )}
                    <button style={{height: "50px", width:"50px", borderRadius: "50%", marginLeft:"-50px", marginTop: "10px", fontSize: "30px", border:"2px solid black", float: "right"}}>♥</button>
                </div>
            ))}
            </div>
        </div>
    )
}
export default MojeUlubione