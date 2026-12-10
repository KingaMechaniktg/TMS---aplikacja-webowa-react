import { Component } from "react";

class ErrorBoundary extends Component {
    constructor(props){
        super(props);
        this.state = {czyBlad: false};
    }

    static getDerivedStateFromError(){
        return {czyBlad: true};
    }

    componentDidCatch(error, info){
        console.error("Błąd aplikacji:", error, info);
    }

    render(){
        if(this.state.czyBlad){
            return (
                <div className="komunikat-bledu" role="alert">
                    <h1>Ups!</h1>
                    <h2>Coś poszło nie tak.</h2>
                    <p>Spróbuj ponownie uruchomić stronę.</p>
                    <button type="button" className="przycisk-bledu" onClick={() => window.location.reload()} > Odśwież stronę </button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;