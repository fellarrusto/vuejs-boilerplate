TODO
badge soluzioni in attesa
modifica capcom non registrata su invio soluzione al piantone
Pannello stato soluzioni personale

## Authentication

### Mock vs Real API

The app supports mock authentication for development without a backend.

**Enable mock auth:** In `.env`, set:
```
VITE_MOCK_AUTH=true
```

Mock credentials:
- `admin` / `admin` (admin role)
- `user` / `user` (user role)
- `com` / `com` (com role)

**Switch to real API:** Set `VITE_MOCK_AUTH=false` or remove the variable, then restart the dev server.
