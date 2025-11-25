interface ImportMetaEnv {
  readonly VITE_ENV: string;
  readonly VITE_API_URL_DEVELOPMENT: string;
  readonly VITE_API_URL_SANDBOX: string;
  readonly VITE_API_URL_PRODUCTION: string;
  readonly VITE_IMG_URL_DEVELOPMENT: string;
  readonly VITE_IMG_URL_SANDBOX: string;
  readonly VITE_IMG_URL_PRODUCTION: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
