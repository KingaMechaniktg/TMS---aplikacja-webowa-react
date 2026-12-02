import ubrania from "../Files/ubrania";
function UbraniaZKategorii({kategoria, wybraneUbrania, setWybraneUbrania}){
    const fragment_garderoby = ubrania.filter(u => u.kategoria == kategoria);
    function dodajUbranie(ubranie){
        console.log("Kliknięto:", ubranie);

        setWybraneUbrania(obecne =>
            obecne.some(o => o.id === ubranie.id)
                ? obecne.filter(o => o.id !== ubranie.id)
                : [...obecne, ubranie]
        )
    }
    return (<div style={{height: "45vh", }}>
        <p>{kategoria}</p>
        <div style={{overflowX: "auto",backgroundColor: "navy", width: "100%", height: "40vh", display: "flex", overflowY: "hidden"}}>
            {fragment_garderoby.map(u => (
                <div key={u.id} style={{height:"40vh", width: "fit-content", marginRight: "10px", flex: "0 0 200px" }}>
                    
                    <img src={u.url_zdjecia} alt={u.alt} style={{height: "30vh", maxWidth: "200px" }}/>
                    <button onClick={() => dodajUbranie(u)} style={{height: "50px", width: "50px",  fontSize: "30px", borderRadius: "50%", marginTop: "-150px", marginRight: "10px", border:"1px solid black"}}>
                        {wybraneUbrania.some(element => element.id === u.id) ? "♥" : "♡"}
                    </button>
                </div>
            ))}
        </div>
    </div>)
}

export default UbraniaZKategorii;