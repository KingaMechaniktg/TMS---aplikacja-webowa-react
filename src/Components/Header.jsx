import { Link } from "react-router";

function Header(){
    return (
        <div className="naglowek-aplikacji">
            <Link to="/" className="tytul-aplikacji">
                <h2>TMS - Tanio modnie i stylowo</h2>
            </Link>
            <p>Hmm, znowu nie masz w co się ubrać?</p>
        </div>
    );
}

export default Header;