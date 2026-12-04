
import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "Ali Mejber | Développeur Full Stack",
  description:
    "Portfolio professionnel d'un ingénieur informatique",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
