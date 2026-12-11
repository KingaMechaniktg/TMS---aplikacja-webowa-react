import Header from "../Components/Header";
import { MemoryRouter } from "react-router";

export default {
    title: "Komponenty/Header",
    component: Header,
    decorators: [
        (Story) => (
            <MemoryRouter>
                <Story />
            </MemoryRouter>
        )
    ],
    parameters: {
        docs: {
            description: {
                component: "Nagłówek aplikacji umożliwiający powrót do strony głównej."
            }
        }
    }
};

export const Domyslny = {};