import { NavLink, useRouteError } from "react-router";
import Header from "../Components/Header";

function Error(){
    const blad = useRouteError();

    return (
        <div className="strona-bledu">
            <Header/>
            <div className="komunikat-bledu">
                <h1>{blad?.status || "Ups!"}</h1>
                <h2>{blad?.status === 404 ? "Nie znaleziono strony" : "Coś poszło nie tak"}</h2>
                <p>Wróć do swojej garderoby!</p>

                <NavLink to="/" className="przycisk-bledu">Wróć do strony głównej</NavLink>
            </div>
        </div>
    );
}

export default Error;