# Veruska Nail Artist & Beauty

Sito web per il salone di nail art Veruska a Milano. React + Vite + API serverless Vercel + prenotazioni custom con Stripe (opzionale).

## Sviluppo

### Sviluppo locale (consigliato)

```bash
npm install
npm run dev
```

Avvia **due processi**:
- API prenotazioni su `http://127.0.0.1:3000` (`dev:api`)
- Frontend Vite su [http://localhost:5173](http://localhost:5173) (proxy `/api` → API locale)

Non serve login Vercel. Se l’API non parte, in sviluppo gli orari vengono comunque calcolati lato client (solo visualizzazione; la conferma prenotazione richiede l’API).

### Solo frontend (senza prenotazioni)

```bash
npm run dev:web
```

### Vercel Dev (opzionale)

```bash
npm run dev:full
```

Richiede [Vercel CLI](https://vercel.com/docs/cli) autenticata.

## Build

```bash
npm run build
npm run preview
```

## Prenotazione e pagamenti

| Route | Descrizione |
|-------|-------------|
| `/book-online` | Elenco servizi |
| `/prenota/:serviceId` | Wizard prenotazione (servizio → data → orario → dati → conferma) |
| `/prenota/conferma` | Esito positivo |
| `/prenota/annullata` | Pagamento annullato (Stripe) |

### Feature flag pagamento

| Variabile | Effetto |
|-----------|---------|
| `VITE_ENABLE_PAYMENT=false` | Prenotazione senza carta (`POST /api/bookings`) |
| `VITE_ENABLE_PAYMENT=true` | Redirect a Stripe Checkout (`POST /api/checkout`) |
| `ENABLE_PAYMENT` | Stesso controllo lato server (obbligatorio in produzione) |

Copia [`.env.example`](.env.example) in `.env` e configura le chiavi.

### Setup Upstash Redis

1. Crea un database su [Upstash](https://upstash.com)
2. Collega il progetto Vercel (integrazione Redis)
3. Imposta `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`

Senza Redis in locale, le API usano un store in memoria (solo per test).

### Setup Stripe (se pagamento attivo)

1. Crea account [Stripe](https://stripe.com)
2. Imposta `STRIPE_SECRET_KEY` e `ENABLE_PAYMENT=true` / `VITE_ENABLE_PAYMENT=true`
3. Webhook endpoint: `https://tuodominio.it/api/webhooks/stripe`
4. Eventi: `checkout.session.completed`, `checkout.session.expired`
5. Imposta `STRIPE_WEBHOOK_SECRET`

Test locale webhook: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`

## Variabili d'ambiente

Vedi [`.env.example`](.env.example).

## Pagine

- `/` — Home
- `/curriculum` — Formazione
- `/portfolio` — Galleria
- `/book-online` — Servizi
- `/blog` — Articoli

## Deploy su Vercel

1. Collega il repository
2. Imposta le variabili d'ambiente da `.env.example`
3. Deploy: frontend (`dist`) + funzioni in `/api`

`vercel.json` gestisce rewrite SPA e route API.
