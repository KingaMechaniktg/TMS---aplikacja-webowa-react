import { useState } from "react";
import ubrania from "./ubrania";

function PolaczUbrania(){
    const [wybranyKolor, setWybranyKolor] = useState("czarny")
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
    return(<div >
        {Object.keys(kodyKolorow).map(kolor => (
            <button style={{borderRadius: "50%", marginRight: "10px", width: "50px", border: wybranyKolor === kolor ? "3px solid black" : "1px solid gray", height: "50px", backgroundColor: kodyKolorow[kolor]}} key={kolor} onClick={() => setWybranyKolor(kolor)}></button>
        ))}
        <div style={{height: "60vh", overflowY: "auto"}}>
            <div style={{height: "28vh", overflowY: "auto", display: "flex", flexDirection: "row", flexWrap: "nowrap", overflowX: "auto"}}>
                {ubrania.filter(u => (u.kolor === wybranyKolor || polaczenia[wybranyKolor].includes(u.kolor)) && u.wyswietlanie == "gora").map(ubranie => (     
                    <img src={ubranie.url_zdjecia} key={ubranie.id} alt={ubranie.alt} style={{height: "25vh", border: "2px solid black", borderRadius: "10px", marginRight: "10px"}}/>
                ))}
            </div>
            <div style={{height: "28vh", overflowY: "auto", display: "flex", flexDirection: "row", flexWrap: "nowrap", overflowX: "auto"}}>
                {ubrania.filter(u => (u.kolor === wybranyKolor || polaczenia[wybranyKolor].includes(u.kolor)) && u.wyswietlanie == "dol").map(ubranie => (     
                    <img src={ubranie.url_zdjecia} key={ubranie.id} alt={ubranie.alt} style={{height: "25vh", border: "2px solid black", borderRadius: "10px", marginRight: "10px"}}/>
                ))}
            </div>
            <div style={{height: "28vh", overflowY: "auto", display: "flex", flexDirection: "row", flexWrap: "nowrap", overflowX: "auto"}}>
                {ubrania.filter(u => (u.kolor === wybranyKolor || polaczenia[wybranyKolor].includes(u.kolor)) && u.wyswietlanie == "prawo").map(ubranie => (     
                    <img src={ubranie.url_zdjecia} key={ubranie.id} alt={ubranie.alt} style={{height: "25vh", border: "2px solid black", borderRadius: "10px", marginRight: "10px"}}/>
                ))}
            </div>
        </div>
        
    </div>)
}
export default PolaczUbrania