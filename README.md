# Ware-House Frontend (Angular)

This is a minimal Angular frontend scaffold for the **ware-house** backend.
It includes models, services and components that match the backend REST API:
`/api/warehouses`.

To run locally (you need Angular CLI and Node):
```bash
npm install
npm start
```

The dev server uses a proxy to forward `/api` to the backend. Create `proxy.conf.json`:
```json
{
  "/api": {
    "target": "http://localhost:8080",
    "secure": false,
    "changeOrigin": true
  }
}
```
and run `ng serve --proxy-config proxy.conf.json`.
