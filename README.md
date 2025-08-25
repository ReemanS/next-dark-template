# Next.js Dark Mode Template

This is a template repository built with [Next.js](https://nextjs.org) and pre-configured with a simple dark mode implementation. Perfect for those who want to start a new project with dark mode support out of the box.

## Features

- 🌓 Seamless dark/light mode switching
- 🎨 Uses TailwindCSS v4 with custom dark mode variant
- 🔄 Persists theme preference in localStorage
- 🖥️ Syncs with system preference by default
- ⚡ Built with Next.js App Router
- 📘 Built with TypeScript

## Getting Started

First, clone this repository to your local machine:

```bash
git clone https://github.com/ReemanS/next-dark-template.git
cd next-dark-template
```

Install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`.

## How to Use Dark Mode

### In Components

This template uses a custom Tailwind dark variant that works with the `dark:` prefix. Simply add the `dark:` prefix to any Tailwind class to apply styles specifically for dark mode:

```jsx
<div className="bg-white text-black dark:bg-gray-900 dark:text-white">
  This content will have a white background with black text in light mode, and a
  dark gray background with white text in dark mode.
</div>
```

### Theme Toggle Component

A ready-to-use `ThemeToggle` component is included:

```jsx
import ThemeToggle from "@/components/ThemeToggle";

export default function YourComponent() {
  return (
    <div>
      <ThemeToggle />
      {/* Your other content */}
    </div>
  );
}
```

### Accessing Theme in Custom Components

Use the `useTheme` hook to access the current theme and toggle function:

```jsx
import { useTheme } from "@/hooks/useTheme";

export default function CustomComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      Current theme: {theme}
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}
```

## Project Structure

- `/src/contexts/ThemeContext.tsx` - Theme context provider and logic
- `/src/hooks/useTheme.tsx` - Custom hook for accessing theme state
- `/src/components/ThemeToggle.tsx` - Theme toggle button component
- `/src/globals/globals.css` - Global styles with theme variables

## Customization

### Theme Colors

You can easily customize the theme colors by editing the CSS variables in `/src/globals/globals.css`:

```css
@theme {
  --color-text-dark: #ffffff;
  --color-background-dark: #0a0a0a;
  --color-text: #040316;
  --color-background: #fafaff;
  /* Add more custom colors as needed */
}
```

### Adding More Components

When creating new components, follow this pattern for dark mode support. Feel free to modify it according to your theme:

```jsx
// Example Button component
export function Button({ children, ...props }) {
  return (
    <button
      className="px-4 py-2 rounded bg-primary text-white dark:bg-primary-dark dark:text-black transition-colors"
      {...props}
    >
      {children}
    </button>
  );
}
```

## How It Works

The dark mode is applied by setting a `data-theme="dark"` attribute on the document root element, which allows for the dark variant in Tailwind to take effect.

This template uses:

1. **React Context** to manage theme state globally
2. **localStorage** to persist user preferences
3. **media queries** to detect system preferences
4. **CSS custom properties** for theme variables
5. **TailwindCSS dark variant** for styling dark mode
