import { definePreview } from '@storybook/react-vite';
import '../src/index.css';

export default definePreview({
    addons: [],
    tags: ['autodocs'],
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
});