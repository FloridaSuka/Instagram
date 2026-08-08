# Phishing Awareness Simulator

Projekt edukativ per workshop. Forma simulon login, por nuk ruan password-e reale.

## Cfare ruhet ne databaze

- username ose test-id
- koha
- `password: "REDACTED"`
- gjatesia e password-it
- user-agent
- hash i shkurter i IP-se

## Deploy ne Netlify

1. Hidhe projektin ne GitHub ose perdor deploy manual.
2. Ne Netlify vendos environment variable:
   - `ADMIN_TOKEN` = nje token i gjate sekret
   - Opsionale per API access: `SITE_ID` dhe `BLOBS_TOKEN` ose `NETLIFY_AUTH_TOKEN`
3. Deploy site.
4. Forma kryesore eshte `/`.
5. Paneli per rezultate eshte `/admin.html`.

## Lokalisht

Instalo varesite:

```bash
npm install
```

Nise me Netlify dev:

```bash
npm run dev
```

Per admin lokalisht, vendos `ADMIN_TOKEN` ne environment para nisjes.
