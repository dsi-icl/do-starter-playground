import { vizzy } from '@dsi-icl/vizzy-sdk/vite';

export default {
    plugins: [vizzy()],
    publicDir: false,
    server: { host: '127.0.0.1' }
};
