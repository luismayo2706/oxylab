# Oxylab - Configuración de Backend (Dual)

La app selecciona backend automáticamente:
- **LAN/AppServ (localhost/192.168.x.x):** usa PHP + MySQL (`/api`)
- **Web/App pública:** usa Supabase (si está configurado)
- **Fallback:** localStorage (modo local)

## Opción A: PHP + MySQL (AppServ / LAN)
1. Abre phpMyAdmin en AppServ.
2. Importa `api/schema.sql`.
3. Revisa credenciales en `api/config.php` (por defecto root sin contraseña).
4. Abre: `http://localhost/open_code/oxylab/`
5. El sistema detecta `api/health.php` y entra en modo PHP+MySQL.

Admin: usuario `admin`, contraseña `monitoreoc31`.

## Opción B: Supabase (Web + App Android/iOS)
1. Crea proyecto en https://supabase.com
2. En SQL Editor ejecuta `supabase/schema.sql`.
3. En `supabase/config.js` coloca:
   - `enabled: true`
   - `url: "https://TU-PROYECTO.supabase.co"`
   - `anonKey: "TU_ANON_KEY"`
4. Sube a GitHub Pages / compila app con Capacitor.
5. Para admin en Supabase: crea usuario en Auth con email `admin@oxylab.local` y la contraseña, y pon su `role` en `profiles` como `admin`.

## Notas
- Los alumnos se guardan con nombre completo (apellido paterno, materno, nombre), grupo y correo.
- El progreso se sincroniza al backend cuando hay conexión; localStorage queda como respaldo.
