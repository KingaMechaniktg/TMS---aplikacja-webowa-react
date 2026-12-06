import { useEffect, useState } from "react";

function PoloczeniaKolorystyczne(){
    const [kolory, setKolory] = useState([])
    const [kolorBazowy, setKolorBazowy] = useState("#795548");
    const rodzaje = [
        { mode: "monochrome", nazwa: "Monochromatyczne" },
        { mode: "analogic", nazwa: "Analogiczne" },
        { mode: "complement", nazwa: "Dopełniające" },
        { mode: "analogic-complement", nazwa: "Analogiczne dopełniające" },
        { mode: "triad", nazwa: "Triadyczne" }
    ];
   useEffect(() => {
        Promise.all(
            rodzaje.map(rodzaj =>
                fetch(`https://www.thecolorapi.com/scheme?hex=${kolorBazowy.slice(1)}&mode=${rodzaj.mode}&count=3`).then(odpowiedz => odpowiedz.json()).then(dane => ({
                    nazwa: rodzaj.nazwa,
                    paleta: dane.colors
                }))
            )
        ).then(dane => {
            setKolory(dane);
        }).catch(error => {
            console.log("Błąd:", error);
        });
    }, [kolorBazowy]);
    return(<div style={{overflowY: "auto", height:"70vh"}}>
        <h1>Połączenia kolorystyczne</h1>
        <span>Wybierz kolor:    </span>
        <input type="color" value={kolorBazowy} onChange={e => setKolorBazowy(e.target.value)} />
        <span>  {kolorBazowy}</span>
        {kolory.map(rodzaj => (
        <div key={rodzaj.nazwa} style={{marginBottom: "20px", overflowX: "auto"}}>
            <h2>{rodzaj.nazwa}</h2>
            <div style={{display: 'flex', gap: "20px", overflowX: "auto", justifyContent: "safe center"}}>
                {rodzaj.paleta.map(kolor => (
                    <div key={kolor.hex.value} style={{textAlign: "center"}}>
                        <div style={{backgroundColor: kolor.hex.value, height: "100px", width: "150px", border: `4px solid ${kolorBazowy}`, borderRadius: "10px"}}/>
                        <p>{kolor.name.value}</p>
                        <p>{kolor.hex.value}</p>
                    </div>
            ))}

        </div>

    </div>
        ))}
    </div>)
}
export default PoloczeniaKolorystyczne;