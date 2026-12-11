import ErrorBoundary from "../Components/ErrorBoundary";

function KomponentZBledem() {
    throw new Error("Przykładowy błąd komponentu");
}

export default {
    title: "Komponenty/ErrorBoundary",
    component: ErrorBoundary,
    parameters: {
        docs: {
            description: {
                component: "Komponent przechwytujący błędy renderowania i wyświetlający komunikat zamiast niedziałającej strony."
            }
        }
    }
};

export const PoprawneDzialanie = {
    render: () => (
        <ErrorBoundary>
            <p>Komponent działa poprawnie.</p>
        </ErrorBoundary>
    )
};

export const WystapienieBledu = {
    render: () => (
        <ErrorBoundary>
            <KomponentZBledem />
        </ErrorBoundary>
    )
};