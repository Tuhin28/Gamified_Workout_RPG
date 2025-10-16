export const config = {
  supabaseUrl: (import.meta.env.VITE_SUPABASE_URL as string) ?? '',
  supabaseAnonKey: (import.meta.env.VITE_SUPABASE_ANON_KEY as string) ?? '',
  authRedirectUrl: (import.meta.env.VITE_AUTH_REDIRECT_URL as string) || (typeof window !== 'undefined' ? window.location.origin : ''),
  openrouterApiKey: (import.meta.env.VITE_OPENROUTER_API_KEY as string) || '',
  openrouterBaseUrl: (import.meta.env.VITE_OPENROUTER_BASE_URL as string) || 'https://openrouter.ai/api/v1/chat/completions',
};
