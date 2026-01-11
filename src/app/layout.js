import "./globals.css";
import Page from "./home";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Page />
      </body>
    </html>
  );
}
