import { useState } from "react"
import MenuUlubione from "../Components/MenuUlubione"
import { useOutletContext } from "react-router";

function MojeUlubione(){
const {mojeUlubioneStylizacje, setMojeUlubioneStylizacje } = useOutletContext();
function usunStylizacje(id){
    setMojeUlubioneStylizacje(obecne =>
        obecne.filter(s => s.id !== id)
    );
}
    return(
        <div>
            <MenuUlubione/>
            <div style={{ overflowY: "auto", overscrollBehaviorX: "contain", display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "center", alignContent: "flex-start", gap: "30px", height: "67vh", paddingBottom: "20px", marginTop: "30px" }}>                   {mojeUlubioneStylizacje.map(s => (
                <div key={s.id} style={{ display: "flex", flexDirection: "row", height: "50vh", width: "fit-content", border: "2px solid navy", borderRadius: "10px", padding: "10px" }}>                    <div style={{display: "flex", flexDirection: "column"}}>
                    {s.gora && (
                        <img src={s.gora.url_zdjecia} alt={s.gora.alt} style={{height: "23vh"}}/>
                    )}

                    {s.dol && (
                        <img src={s.dol.url_zdjecia} alt={s.dol.alt} style={{height: "23vh"}}/>
                    )}
                    </div>

                    {s.prawo && (
                        <img src={s.prawo.url_zdjecia} alt={s.prawo.alt} style={{height: "46vh"}}/>
                    )}
                    <button onClick={() => usunStylizacje(s.id)} style={{height: "50px", width:"50px", borderRadius: "50%", marginLeft:"-50px", marginTop: "10px", fontSize: "30px", border:"2px solid black", float: "right"}}>♥</button>
                </div>
            ))}
            </div>
        </div>
    )
}
export default MojeUlubione