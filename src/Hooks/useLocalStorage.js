import { useState, useEffect } from "react";

function useLocalStorage(klucz, wartoscPoczatkowa){

    const [wartosc, setWartosc] = useState(() => {
        try {
            const zapisane = localStorage.getItem(klucz);

            return JSON.parse(zapisane) ?? wartoscPoczatkowa;
        }
        catch {
            return wartoscPoczatkowa;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(klucz, JSON.stringify(wartosc));
        }
        catch(blad){
            console.error("Błąd zapisu:", blad);
        }
    }, [klucz, wartosc]);

    return [wartosc, setWartosc];
}

export default useLocalStorage;