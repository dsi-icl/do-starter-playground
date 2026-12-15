import { fileURLToPath } from 'node:url';
import { vizzy } from '@vizzy/sdk/vite';

export default {
    root: fileURLToPath(new URL('./', import.meta.url)),
    plugins: [vizzy({ root: 'apps/vizzy' })],
    publicDir: false,
    server: { host: '127.0.0.1' }
};
