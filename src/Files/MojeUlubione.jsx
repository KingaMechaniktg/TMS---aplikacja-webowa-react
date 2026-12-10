import MenuUlubione from "../Components/MenuUlubione";
import { useOutletContext } from "react-router";

function MojeUlubione(){
    const { mojeUlubioneStylizacje, setMojeUlubioneStylizacje } = useOutletContext();
    function usunStylizacje(id){setMojeUlubioneStylizacje(obecne =>obecne.filter(s => s.id !== id))}

    return (
        <div className="moje-ulubione">
            <MenuUlubione/>

            {mojeUlubioneStylizacje.length === 0 ? (
                <p className="pusta-stylizacja">Nie masz jeszcze zapisanych stylizacji.</p>
            ) : (
                <div className="lista-stylizacji">
                    {mojeUlubioneStylizacje.map(s => (
                        <div key={s.id} className="zapisana-stylizacja">

                            <div className="ubrania-stylizacji">
                                {["gora", "dol", "prawo"].map(p => (
                                    s[p] && (
                                        <img key={p} className={p} src={s[p].url_zdjecia} alt={s[p].alt} />
                                    )
                                ))}
                            </div>

                            <button className="usun-stylizacje" onClick={() => usunStylizacje(s.id)} aria-label="Usuń stylizację z ulubionych">♥</button>

                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default MojeUlubione;