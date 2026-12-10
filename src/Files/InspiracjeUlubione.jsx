import MenuUlubione from "../Components/MenuUlubione";
import { useOutletContext } from "react-router";

function InspiracjeUlubione(){
    const { uluInspiracje, setUluInspiracje } = useOutletContext();

    function usunZUlubionych(id){
        const nowaLista = uluInspiracje.filter(i => i.id !== id);
        setUluInspiracje(nowaLista);
    }

    return (
        <div className="inspiracje">
            <MenuUlubione/>

            {uluInspiracje.length === 0 ? (
                <p className="pusta-stylizacja">Nie masz jeszcze zapisanych inspiracji</p>
            ) : (
                <div className="lista-inspiracji">
                    {uluInspiracje.map(zdj => (
                        <div key={zdj.id} className="karta-inspiracji">
                            <img src={zdj.urls.small} alt={zdj.alt_description}/>
                            <button onClick={() => usunZUlubionych(zdj.id)} className="przycisk-inspiracji" > ♥ Usuń z ulubionych </button>

                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default InspiracjeUlubione;