import Footer from "../Components/Footer";

export default {
    title: "Komponenty/Footer",
    component: Footer,
    decorators: [
        (Story) => (
            <footer
                className="glowny-footer"
                style={{
                    position: "relative",
                    minHeight: "50px",
                    width: "100%"
                }}
            >
                <Story />
            </footer>
        )
    ],
    parameters: {
        docs: {
            description: {
                component: "Stopka wyświetlana na wszystkich podstronach aplikacji."
            }
        }
    }
};

export const Domyslny = {};