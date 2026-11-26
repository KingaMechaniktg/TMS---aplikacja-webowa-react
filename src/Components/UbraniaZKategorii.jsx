import ubrania from "../Files/ubrania";
function UbraniaZKategorii({kategoria, wybraneUbrania, setWybraneUbrania}){
    const fragment_garderoby = ubrania.filter(u => u.kategoria == kategoria);
    function dodajUbranie(ubranie){
        setWybraneUbrania(obecne => 
            obecne.some(o => o.id === ubranie.id) ? obecne : [...obecne, ubranie]
        )}
    return (<div style={{height: "45vh", }}>
        <p>{kategoria}</p>
        <div style={{overflowX: "auto",backgroundColor: "navy", width: "100%", height: "40vh", display: "flex", overflowY: "hidden"}}>
            {fragment_garderoby.map(u => (
                <div style={{height:"40vh", width: "fit-content", marginRight: "10px", flex: "0 0 200px" }}>
                    
                    <img src={u.url_zdjecia} alt={u.alt} style={{height: "30vh", maxWidth: "200px" }}/>
                    <input type="button" style={{width: "100%"}} onClick={() => dodajUbranie(u)} value={wybraneUbrania.some(w => w.id === u.id) ? "dodane" : "Musiz dodać"} key={u.id}/>
                </div>
            ))}
        </div>
    </div>)
}
//reserved
export default UbraniaZKategorii;