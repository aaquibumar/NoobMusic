# Contributing to NoobMusic

Thanks for taking the time to contribute! Ideas, bug reports, documentation improvements and code contributions are welcome.

## Before you start

- Search existing issues to avoid duplicates.
- For larger changes, open an issue first to discuss the approach.
- Keep changes focused and explain why they are needed.
- Never commit credentials, API keys, tokens, or real user data.

## Local setup

1. Fork the repository.
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/NoobMusic.git
   cd NoobMusic
   ```
3. Install dependencies with `npm install`.
4. Create `.env.local` using the variable names in the README.
5. Run `npm run dev`.

## Making a change

- Create a branch: `git switch -c feature/short-description`.
- Follow the existing React and CSS patterns.
- Keep UI changes responsive and accessible.
- Run `npm run lint` and `npm run build` before submitting.
- Describe the change and include screenshots for visual updates when possible.

## Pull requests

Please include:

- A clear summary of the change.
- The reason for the change.
- How you tested it.
- Screenshots or a short recording for UI changes.
- Any follow-up work that remains.

By submitting a contribution, you confirm that you have the right to submit the work under the project's applicable terms. No contribution is guaranteed to be accepted.
