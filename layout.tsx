export const metadata = {
  title: "Ristructa S.r.l. — Ristrutturazioni e Marmi",
  description: "Progettazione e ristrutturazione di appartamenti a Napoli, in Campania e in tutta Italia. Specialisti in lavorazioni di marmi con Marmi Bertoli.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
