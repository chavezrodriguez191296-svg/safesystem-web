import "./globals.css";

export const metadata = {
  title: "SafeSystem Dashboard",
  description: "Gestión de equipos y mantenimiento",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
