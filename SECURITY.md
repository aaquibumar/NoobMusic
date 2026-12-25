# Security Policy

## Reporting a vulnerability

Please do not report security vulnerabilities in public issues.

Contact the maintainer through the GitHub profile: https://github.com/aaquibumar. Include a clear description, impact, and steps to reproduce where possible. Avoid including real user data or live credentials.

## Secret-handling guidance

- Never commit `.env.local`, API keys, access tokens, passwords or service-role credentials.
- Treat every `VITE_*` environment variable as public because it is bundled into browser code.
- Keep privileged Supabase keys and third-party API secrets in server-side environments such as Supabase Edge Function secrets.
- Apply Supabase Row Level Security policies so users can access only their own records and files.
