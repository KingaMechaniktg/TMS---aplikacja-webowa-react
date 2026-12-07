import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import Menu from "./Menu";

function Layout(){
    const [wybraneUbrania, setWybraneUbrania] = useState(JSON.parse(localStorage.getItem("mysleSzafa")) || [])
    const [wybraneUbraniaKolory, setWybraneUbraniaKolory] = useState(JSON.parse(localStorage.getItem("mysleKolory")) || []);
    useEffect(() => {
        localStorage.setItem("mysleSzafa", JSON.stringify(wybraneUbrania))
    }, [wybraneUbrania])
    useEffect(() => {
        localStorage.setItem("mysleKolory", JSON.stringify(wybraneUbraniaKolory));
    }, [wybraneUbraniaKolory]);
    return (<>
    <header style={{height: "13vh", width: "100%"}}><Header/></header>
    <nav><Menu/></nav>
    <main style={{height: "77vh", width: "100%", marginBottom: "3vh"}}><Outlet context={{wybraneUbrania, setWybraneUbrania, wybraneUbraniaKolory, setWybraneUbraniaKolory}}/></main>
    <footer style={{height: "5vh", width: "100%"}}><Footer/></footer>
    
    </>)
}
export default Layout;