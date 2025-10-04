// pages/_document.js
import { Html, Head, Main, NextScript } from 'next/document';

function setInitialTheme() {
  const script = `
    (function() {
      function getInitialTheme() {
        // 1. Check for a saved theme in localStorage
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme) {
          return storedTheme;
        }
        // 2. Check for the user's OS preference
        const userMedia = window.matchMedia('(prefers-color-scheme: dark)');
        if (userMedia.matches) {
          return 'dark';
        }
        // 3. Default to light
        return 'light';
      }

      const theme = getInitialTheme();
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      }
      // We don't need an else block because 'light' is the default
      // and the 'dark' class won't be present.
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        {setInitialTheme()}
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}