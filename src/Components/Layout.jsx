import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState, Suspense } from "react";
import Loader from "./Loader";
import Menu from "./Menu";
import ErrorBoundary from "./ErrorBoundary";
import { useLocation } from "react-router";
import useLocalStorage from "../Hooks/useLocalStorage";

function Layout(){
    const lokalizacja = useLocation()
    const [wybraneUbrania, setWybraneUbrania] = useLocalStorage("mysleSzafa", []);
    const [wybraneUbraniaKolory, setWybraneUbraniaKolory] = useLocalStorage("mysleKolory", []);
    const [mojeUlubioneStylizacje, setMojeUlubioneStylizacje] = useLocalStorage("mojeUlubioneStylizacje", []);

const [uluInspiracje, setUluInspiracje] =
    useLocalStorage("ulubioneInspiracje", []);
    return (<>
    <header style={{height: "13vh", width: "100%"}}><Header/></header>
    <nav><Menu/></nav>
    <main style={{height: "77vh", width: "100%", marginBottom: "3vh"}}><ErrorBoundary key={lokalizacja.pathname}><Suspense fallback={<Loader/>}><Outlet context={{wybraneUbrania,setWybraneUbrania,wybraneUbraniaKolory,setWybraneUbraniaKolory,mojeUlubioneStylizacje,setMojeUlubioneStylizacje,uluInspiracje,setUluInspiracje}}/></Suspense></ErrorBoundary></main>
    <footer style={{height: "5vh", width: "100%"}}><Footer/></footer>
    
    </>)
}
export default Layout;