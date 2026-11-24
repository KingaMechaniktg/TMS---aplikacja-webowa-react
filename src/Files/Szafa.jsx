import Footer from "../Components/Footer";
import Header from "../Components/Header";
import UbraniaZKategorii from "../Components/UbraniaZKategorii";

function Szafa(){
    const kategorie = ["bluzy", "koszulki z długim rękawem", "koszulki", "koszule", "spodnie dresowe", "spodnie eleganckie", "spódniczki", "sukienki"]
    return(<div>
       
        <main style={{height: "65vh", overflowY: "auto"}}>
            {kategorie.map(k => (
                <UbraniaZKategorii kategoria={k}/>
            ))}
        </main>
        
    </div>)
}
export default Szafa;