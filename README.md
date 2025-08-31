# Ristructa S.r.l. — Sito One‑Page (Next.js + Tailwind)

## Deploy su Vercel (consigliato)
1. Crea un repository **GitHub** (es. `ristructa-site`) e carica tutti i file di questa cartella.
2. Vai su **vercel.com**, crea un account e collega GitHub.
3. **New Project** → seleziona il repo → framework: *Next.js* → imposta *Build Command* `next build` (default) e *Output Directory* `.next` (default).
4. Deploy! In ~1 minuto avrai l'anteprima e un dominio tipo `https://ristructa.vercel.app`.
5. Aggiungi il dominio personalizzato (es. `ristructa.it`) da **Settings → Domains**.

## Sviluppo locale
```bash
npm install
npm run dev
# apri http://localhost:3000
```

## Dove modificare i contenuti
- Testi e contatti: `app/page.tsx` nell'oggetto `AZIENDA` e negli array `servizi`, `lavori`, `testimonianze`.
- Logo: `public/ristructa.png` (sostituisci con il tuo file).
- Stili globali: `app/globals.css`.

## Note
- Form contatti: attualmente è statico. Per invii reali puoi usare **Formspree**, **Netlify Forms**, **Vercel Serverless Functions** o un backend dedicato.
- Le immagini demo sono da Unsplash. Sostituiscile con i tuoi lavori.
