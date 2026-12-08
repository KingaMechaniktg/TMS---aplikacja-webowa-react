import { useState } from "react";
import { useOutletContext } from "react-router";

function Mysle({zrodlo}){
    const kontekst = useOutletContext();
    const { mojeUlubioneStylizacje, setMojeUlubioneStylizacje} = kontekst;
    const wybraneUbrania = zrodlo === "szafa" ? kontekst.wybraneUbrania : kontekst.wybraneUbraniaKolory;
    const setWybraneUbrania = zrodlo === "szafa" ? kontekst.setWybraneUbrania : kontekst.setWybraneUbraniaKolory;
    const [indexDol, setIndexDol] = useState(0)
    const [indexGora, setIndexGora] = useState(0)
    const [indexPrawo, setIndexPrawo] = useState(0)
    const gora = wybraneUbrania.filter(g => g.wyswietlanie === "gora")
    const dol = wybraneUbrania.filter(d => d.wyswietlanie === "dol")
    const prawo = wybraneUbrania.filter(p => p.wyswietlanie === "prawo")
    const idStylizacji = `${gora[indexGora]?.id}-${dol[indexDol]?.id}-${prawo[indexPrawo]?.id}`;
    const aktualnaStylizacja = {
        id: idStylizacji,
        gora: gora[indexGora] || null,
        dol: dol[indexDol] || null,
        prawo: prawo[indexPrawo] || null
    };
    function dodaj_moja_ulubiona_stylizacje() {
        const nowaLista = mojeUlubioneStylizacje.some(u => u.id === idStylizacji)? mojeUlubioneStylizacje.filter(u => u.id !== idStylizacji): [...mojeUlubioneStylizacje, aktualnaStylizacja];
        setMojeUlubioneStylizacje(nowaLista);
    }
    function wyczyscUbrania(){
        setWybraneUbrania([]);
        setIndexGora(0);
        setIndexDol(0);
        setIndexPrawo(0);
    }
    function wczensniej(setIndex, dlugosc){
        setIndex(index => (index + dlugosc - 1) % dlugosc);
    }
    function kolejny(setIndex, dlugosc){
         setIndex(index => (index + 1) % dlugosc);
    }

    if((gora.length > 0  && dol.length > 0) || (gora.length > 0 && prawo.length > 0) || (prawo.length > 0 && dol.length > 0)){
    return (<div>
            
            <h2 style={{width: "90%", marginRight: "-50px"}}>Dobierz końcową stylizację</h2>
            <button onClick={() => dodaj_moja_ulubiona_stylizacje()} style={{height: "50px", width:"50px", borderRadius: "50%", marginLeft:"-50px", marginTop: "-50px", fontSize: "30px", border:"2px solid black", float: "right"}}>{mojeUlubioneStylizacje.some(u => u.id === idStylizacji)? "♥": "♡"}</button>
            <button onClick={() => wyczyscUbrania()} style={{height: "50px", width:"fit-content", borderRadius: "10px",  marginTop: "-50px",  border:"2px solid black", float: "left"}}>Usuń wszystko</button>
            <div style={{display: "flex", flexDirection: "row"}}>
                    
                {gora.length > 0 && (
                    <div style={{height: "60vh", width: "30vw"}}>
                        {gora.length > 1 && (
                            <button onClick={() => {wczensniej(setIndexGora, gora.length)}} style={{opacity: "50%", marginTop: "-50%", width: "50px", height: "50px", borderRadius:"50%", backgroundColor: "white", border: "2px solid navy", color: "navy", fontSize: "30px"}}>«</button>
                        )}
                        <img src={gora[indexGora].url_zdjecia} alt={gora[indexGora].alt} style={{marginRight: "-60px", marginLeft: "-60px" ,height: "100%", marginBottom: "-50px", border: "2px solid navy", borderRadius: "10px", padding: "10px"}}/>
                        {gora.length > 1 && (
                            <button onClick={() => {kolejny(setIndexGora, gora.length)}} style={{opacity: "50%", marginTop: "-50%", width: "50px", height: "50px", borderRadius:"50%", backgroundColor: "white", border: "2px solid navy", color: "navy", fontSize: "30px"}}>»</button>
                        )}
                    </div>
                )}
            
            
                {dol.length > 0 && (
                    <div style={{height: "60vh" , width: "30vw" }}>
                        {dol.length > 1 && (
                            <button onClick={() => {wczensniej(setIndexDol, dol.length)}} style={{opacity: "50%", marginTop: "-50%", width: "50px", height: "50px", borderRadius:"50%", backgroundColor: "white", border: "2px solid navy", color: "navy", fontSize: "30px"}}>«</button>
                        )}
                        <img src={dol[indexDol].url_zdjecia} alt={dol[indexDol].alt} style={{marginRight: "-60px", marginLeft: "-60px" ,height: "100%", marginBottom: "-50px", border: "2px solid navy", borderRadius: "10px", padding: "10px"}}/>
                        {dol.length > 1 && (
                            <button onClick={() => {kolejny(setIndexDol, dol.length)}} style={{opacity: "50%", marginTop: "-50%", width: "50px", height: "50px", borderRadius:"50%", backgroundColor: "white", border: "2px solid navy", color: "navy", fontSize: "30px"}}>»</button>
                        )}
                    </div>
                )}
                {prawo.length > 0 && (
                    <div style={{height: "60vh" , width: "30vw"}}>
                        {prawo.length > 1 && (
                            <button onClick={() => {wczensniej(setIndexPrawo, prawo.length)}} style={{opacity: "50%", width: "50px", height: "50px", borderRadius:"50%", backgroundColor: "white", border: "2px solid navy", color: "navy", fontSize: "30px"}}>«</button>
                        )}
                        <img src={prawo[indexPrawo].url_zdjecia} alt={prawo[indexPrawo].alt} style={{marginRight: "-60px", marginLeft: "-60px" ,height: "100%", marginBottom: "-50px", border: "2px solid navy", borderRadius: "10px", padding: "10px"}}/>
                        {prawo.length > 1 && (
                            <button onClick={() => {kolejny(setIndexPrawo, prawo.length)}} style={{opacity: "50%", width: "50px", height: "50px", borderRadius:"50%", backgroundColor: "white", border: "2px solid navy", color: "navy", fontSize: "30px"}}>»</button>
                        )}
                    </div>
                )}
            </div>
    </div>)
    }
    else{
        return(<div>
            <h2>Musisz zabrać pod uwagę jakieś ubrania aby móc o nich myśleć </h2>
        </div>)
    }

}
export default Mysle;