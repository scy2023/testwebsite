import "./globals.css";

export const metadata = {
  title: "Propertia Automation",
  description: "AI Automation for Property Agents & Agencies",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
