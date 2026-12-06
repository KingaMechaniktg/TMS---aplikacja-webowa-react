import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import Menu from "./Menu";

function Layout(){
    const [wybraneUbrania, setWybraneUbrania] = useState(JSON.parse(localStorage.getItem("mysleSzafa")) || [])
    useEffect(() => {
        localStorage.setItem("mysleSzafa", JSON.stringify(wybraneUbrania))
    }, [wybraneUbrania])
    return (<>
    <header style={{height: "13vh", width: "100%"}}><Header/></header>
    <nav style={{height: "7vh", width: "100%"}}><Menu/></nav>
    <main style={{height: "70vh", width: "100%", marginBottom: "3vh"}}><Outlet context={{wybraneUbrania, setWybraneUbrania}}/></main>
    <footer style={{height: "5vh", width: "100%"}}><Footer/></footer>
    
    </>)
}
export default Layout;