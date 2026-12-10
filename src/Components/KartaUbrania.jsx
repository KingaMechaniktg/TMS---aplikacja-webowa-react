function KartaUbrania({ubranie, wybraneUbrania, setWybraneUbrania}){
    const czyWybrane = wybraneUbrania.some(u => u.id === ubranie.id);
    function dodajUbranie(){
        setWybraneUbrania(obecne => obecne.some(o => o.id === ubranie.id) ? obecne.filter(o => o.id !== ubranie.id) : [...obecne, ubranie] );
    }

    return (
        <div className="karta-ubrania">
            <img src={ubranie.url_zdjecia}alt={ubranie.alt}/>
            <button type="button" onClick={dodajUbranie} aria-pressed={czyWybrane} aria-label={czyWybrane ? "Usuń ubranie ze stylizacji" : "Dodaj ubranie do stylizacji"} > {czyWybrane ? "♥" : "♡"} </button>
        </div>
    );
}

export default KartaUbrania;