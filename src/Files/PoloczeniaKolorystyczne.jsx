import { useEffect, useState } from "react";
import Loader from "../Components/Loader";

function PoloczeniaKolorystyczne(){
    const [kolory, setKolory] = useState([])
    const [kolorBazowy, setKolorBazowy] = useState("#795548");
    const [ladowanie, setLadowanie] = useState(true)
    const rodzaje = [
        { mode: "monochrome", nazwa: "Monochromatyczne" },
        { mode: "analogic", nazwa: "Analogiczne" },
        { mode: "complement", nazwa: "Dopełniające" },
        { mode: "analogic-complement", nazwa: "Analogiczne dopełniające" },
        { mode: "triad", nazwa: "Triadyczne" }
    ];
   useEffect(() => {
        setLadowanie(true)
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
        }).finally(() => setLadowanie(false));
    }, [kolorBazowy]);

    if(ladowanie){
        return <Loader />;
    }

    return (
        <div className="polaczenia-kolorystyczne">
            <h2>Połączenia kolorystyczne</h2>

            <div className="wybor-koloru-bazowego">
                <label htmlFor="kolor-bazowy">Wybierz kolor:</label>
                <input id="kolor-bazowy" type="color" value={kolorBazowy} onChange={e => setKolorBazowy(e.target.value)} />
                <span>{kolorBazowy.toUpperCase()}</span>
            </div>

            {ladowanie ? ( <Loader/>) : (
                <div className="lista-palet">
                    {kolory.map(rodzaj => (
                        <div key={rodzaj.nazwa} className="rodzaj-palety">
                            <h2>{rodzaj.nazwa}</h2>

                            <div className="paleta">
                                {rodzaj.paleta.map(kolor => (
                                    <div key={kolor.hex.value} className="element-palety" >
                                        <div className="probka-koloru" style={{backgroundColor: kolor.hex.value, borderColor: kolorBazowy}}></div>
                                        <p>{kolor.name.value}</p>
                                        <span>{kolor.hex.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

        </div>
    )
}

export default PoloczeniaKolorystyczne;