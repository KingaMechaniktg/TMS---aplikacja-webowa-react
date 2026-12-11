import { useState } from "react";
import KartaUbrania from "../Components/KartaUbrania";
import ubrania from "../Files/ubrania";

function PrzykladKarty({ ubranie, zaznaczone }) {
    const [wybraneUbrania, setWybraneUbrania] = useState(zaznaczone ? [ubranie] : []);

    return (
        <KartaUbrania ubranie={ubranie} wybraneUbrania={wybraneUbrania} setWybraneUbrania={setWybraneUbrania} />
    );
}

export default {
    title: "Komponenty/KartaUbrania",
    component: KartaUbrania,
    parameters: {
        docs: {
            description: {
                component: "Komponent wyświetlający ubranie oraz umożliwiający jego zaznaczanie i odznaczanie."
            }
        }
    },
    render: (args) => <PrzykladKarty {...args} />
};

export const Niezaznaczona = {
    args: {
        ubranie: ubrania[0],
        zaznaczone: false
    }
};

export const Zaznaczona = {
    args: {
        ubranie: ubrania[0],
        zaznaczone: true
    }
};