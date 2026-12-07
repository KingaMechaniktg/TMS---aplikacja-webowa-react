import { useState } from "react";
import ubrania from "./ubrania";
import { NavLink, useOutletContext } from "react-router";

function PolaczUbrania(){
    const [wybranyKolor, setWybranyKolor] = useState("czarny")
    const {wybraneUbraniaKolory, setWybraneUbraniaKolory} = useOutletContext();
    
    const polaczenia = {
        "beżowy": ["brązowy", "granatowy", "bordowy"],
        "czarny": ["biały", "beżowy", "szary"],
        "szary": ["różowy", "bordowy", "granatowy"],
        "bordowy": ["beżowy", "szary", "brązowy"],
        "brązowy": ["beżowy", "różowy", "zielony"],
        "zielony": ["beżowy", "brązowy", "biały"],
        "różowy": ["szary", "brązowy", "granatowy"],
        "granatowy": ["beżowy", "biały", "różowy"],
        "biały": ["granatowy", "czarny", "zielony"]
    };
    const kodyKolorow = {
        "beżowy": "#D8C3A5",
        "czarny": "#202020",
        "szary": "#999999",
        "bordowy": "#722F37",
        "brązowy": "#795548",
        "zielony": "#899781",
        "różowy": "#E69DB5",
        "granatowy": "#233451",
        "biały": "#FFFFFF"
    };
    function dodajUbranie(ubranie){
        setWybraneUbraniaKolory(obecne =>
            obecne.some(u => u.id === ubranie.id)
                ? obecne.filter(u => u.id !== ubranie.id)
                : [...obecne, ubranie]
        );
    }
    const pasujaceUbrania = ubrania.filter(u =>
        u.kolor === wybranyKolor ||
        polaczenia[wybranyKolor].includes(u.kolor)
    );
    const grupy = ["gora", "dol", "prawo"];
    return(<div >
        <div style={{display: "flex", alignItems: "center", flexWrap: "nowrap", gap: "10px", margin: "10px 0", width: "100%", boxSizing: "border-box"}}>        
        <div style={{display: "flex", flex: 1, justifyContent: "center", alignItems: "center", gap: "10px", flexWrap: "wrap"}}>
        {Object.keys(kodyKolorow).map(kolor => (
            <button style={{borderRadius: "50%",  width: "50px", border: wybranyKolor === kolor ? "3px solid black" : "1px solid gray", height: "50px", backgroundColor: kodyKolorow[kolor]}} key={kolor} onClick={() => setWybranyKolor(kolor)}></button>
        ))}
        </div>
        <NavLink to="/znajdz_polaczenie/mysle" style={({isActive}) => ({color: isActive ? "white" : "navy", backgroundColor: isActive ? "navy" : "white", flexShrink:"0", whiteSpace:"nowrap", border: "2px solid navy", padding: '5px', borderRadius: "5px", textDecoration: 'none', marginRight:"20px"})}>Ułóż stylizację</NavLink>
        </div>
        <div style={{height: "67vh", overflowY: "auto"}}>
    {grupy.map(grupa => (
        <div key={grupa} style={{height: "29vh", display: "flex", overflowX: "auto"}}>
            {pasujaceUbrania.filter(u => u.wyswietlanie === grupa).map(ubranie => ( 
                <div key={ubranie.id} style={{position: "relative", gap:"10px",  flexShrink: 0, marginRight: "10px", gap: "20px"}}>
                <img src={ubranie.url_zdjecia} alt={ubranie.alt} style={{height: "25vh", marginBottom:"-20px", marginRight: '-60px', border: "2px solid black", borderRadius: "10px"}}/>

                <button onClick={() => dodajUbranie(ubranie)} style={{ width: "50px",height: "50px", border: "2px solid black", borderRadius: "50%",fontSize: "30px"}}> 
                    {wybraneUbraniaKolory.some(u => u.id === ubranie.id) ? "♥" : "♡"}
                </button>
            </div>))}
        </div>
    ))}
</div>
        
    </div>)
}
export default PolaczUbrania