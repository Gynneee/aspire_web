import { Html, Head, Main, NextScript } from 'next/document';

// This function is stringified and injected into the page.
// It runs before any React code, preventing the theme flash.
function setInitialTheme() {
  function getInitialTheme() {
    // 1. Check localStorage for a saved theme
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      return storedTheme;
    }
    // 2. Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  const theme = getInitialTheme();
  
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  }
}

// The stringified version of the function above
const blockingSetInitialTheme = `(function() {
  ${String(setInitialTheme)}
  setInitialTheme();
})()`;


export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        {/* The magic script that prevents the flash */}
        <script dangerouslySetInnerHTML={{ __html: blockingSetInitialTheme }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}