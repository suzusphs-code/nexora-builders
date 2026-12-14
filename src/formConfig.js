// Form service configuration — read from environment variables at BUILD time.
// Copy .env.example to .env for local work; in GitHub Actions set repository
// Variables (Settings > Secrets and variables > Actions > Variables).
//
//   VITE_FORM_PROVIDER   "formspree" or "web3forms"
//   VITE_FORM_ENDPOINT   Formspree endpoint, e.g. https://formspree.io/f/abcdwxyz
//   VITE_WEB3FORMS_KEY   Web3Forms access key (public by design)
const env = import.meta.env;

export const provider = (env.VITE_FORM_PROVIDER || 'formspree').toLowerCase();
export const endpoint = (env.VITE_FORM_ENDPOINT || '').trim();
export const accessKey = (env.VITE_WEB3FORMS_KEY || '').trim();

export function isConfigured() {
  if (provider === 'formspree') {
    return /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint) && !/YOUR/i.test(endpoint);
  }
  if (provider === 'web3forms') {
    return accessKey.length > 8 && !/YOUR/i.test(accessKey);
  }
  return false;
}
