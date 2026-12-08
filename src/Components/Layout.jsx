import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { Suspense } from "react";
import Loader from "./Loader";
import Menu from "./Menu";
import ErrorBoundary from "./ErrorBoundary";
import { useLocation } from "react-router";
import useLocalStorage from "../Hooks/useLocalStorage";
import ubrania from "../Files/ubrania";

function Layout(){
    const lokalizacja = useLocation()
    const [wybraneUbrania, setWybraneUbrania] = useLocalStorage("mysleSzafa", []);
    const [wybraneUbraniaKolory, setWybraneUbraniaKolory] = useLocalStorage("mysleKolory", []);
    const [mojeUlubioneStylizacje, setMojeUlubioneStylizacje] = useLocalStorage("mojeUlubioneStylizacje", []);
    const [listaUbran, setListaUbran] = useLocalStorage("listaUbran", ubrania);
    const [uluInspiracje, setUluInspiracje] =
    useLocalStorage("ulubioneInspiracje", []);
    return (<>
    <header className="glowny-header"><Header/></header>
    <nav className="glowna-nawigacja"><Menu/></nav>
    <main className="glowna-tresc"><ErrorBoundary key={lokalizacja.pathname}><Suspense fallback={<Loader/>}><Outlet context={{wybraneUbrania,setWybraneUbrania,wybraneUbraniaKolory,setWybraneUbraniaKolory,mojeUlubioneStylizacje,setMojeUlubioneStylizacje,uluInspiracje,setUluInspiracje,listaUbran,setListaUbran}}/></Suspense></ErrorBoundary></main>
    <footer className="glowny-footer"><Footer/></footer>
    </>)
}

export default Layout;