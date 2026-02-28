import path from 'path';
const __dirname = path.dirname(new URL(import.meta.url).pathname);

export const VAULT_PATH = path.join(__dirname, '../vault');
