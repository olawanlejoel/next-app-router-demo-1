# Next.js + next-intl Demo

A simple Next.js App Router project with internationalization using `next-intl`.

## Features

- ✅ English and German translations
- ✅ Localized routing (`/en/pathnames` → `/de/pfadnamen`)
- ✅ Language switcher
- ✅ Clean, simple setup

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── messages/           # Translation files
│   ├── en.json        # English translations
│   └── de.json        # German translations
├── src/
│   ├── app/
│   │   ├── [locale]/  # Localized routes
│   │   └── page.tsx   # Root redirect
│   ├── components/    # React components
│   ├── i18n/
│   │   ├── routing.ts # Routing configuration
│   │   └── request.ts # next-intl config
│   └── middleware.ts  # Locale detection
```

## How It Works

- **Middleware:** Detects user locale and redirects to appropriate language path
- **Routing:** Uses `[locale]` dynamic segment for language-specific routes
- **Translations:** JSON files in `/messages` folder
- **Components:** Use `useTranslations()` hook for translations

## Adding a New Language

1. Create a new translation file in `messages/` (e.g., `fr.json`)
2. Add the locale to `src/i18n/routing.ts`:
   ```ts
   locales: ['en', 'de', 'fr']
   ```
3. That's it!

## Learn More

- [next-intl Documentation](https://next-intl.dev)
- [Next.js Documentation](https://nextjs.org/docs)