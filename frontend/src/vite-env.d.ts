/// <reference types="vite/client" />

// So TypeScript knows import.meta.env.VITE_API_BASE_URL from Vite builds.
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
