import Menu from "./Menu";

function Header(){
    return (<div >
        <h2 style ={{padding: '10px', backgroundColor: "navy", color: "white"}}>TMS - Tanio modnie i stylowo</h2>
        <p>Hmm znowu nie masz w co się ubrać?</p>
        <Menu/>
    </div>)
}

export default Header;