# Oxylab

Oxylab es una app web/PWA para aprender programación paso a paso con ejercicios prácticos (variables, constantes, operaciones y retos).

## Incluye
- 9 rutas: JavaScript, Python, TypeScript, Java, C#, Go, PHP, Ruby, Git & GitHub
- 20 ejercicios por ruta (180 total), de menor a mayor
- Editor con ejecución/validación, consola y tests
- Pistas y solución
- Progreso local (XP, nivel, racha, meta diaria)
- PWA instalable (manifest + service worker)

## Ejecutar local
Sirve la carpeta con cualquier servidor estático:

```bash
npx serve .
```

O en AppServ/XAMPP colócala en `www` y abre `http://localhost/oxylab/`.

## Publicar en GitHub
```bash
git init
git add .
git commit -m "Initial commit: Oxylab"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/oxylab.git
git push -u origin main
```

### GitHub Pages
En el repo: Settings → Pages → Deploy from branch → `main` / `/ (root)`.

## Convertir a app móvil (Capacitor) para Google Play / App Store

Requisitos: Node.js, Android Studio (Android), Xcode en macOS (iOS).

```bash
npm install
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npx cap init Oxylab com.oxylab.app --web-dir=.
npx cap add android
npx cap add ios   # solo en macOS
npx cap sync
```

Abrir proyectos nativos:
```bash
npx cap open android
npx cap open ios
```

## Publicar en Google Play
1. Crear cuenta de Google Play Console (pago único).
2. En Android Studio: Build → Generate Signed Bundle/APK (AAB).
3. Crear app en Play Console, subir `.aab`, completar ficha, privacidad, clasificación y pruebas.
4. Enviar a revisión.

## Publicar en App Store
1. Cuenta Apple Developer (anual).
2. En Xcode (macOS): configurar Signing & Capabilities, Archive, subir a App Store Connect.
3. Completar ficha en App Store Connect (capturas, privacidad, descripción).
4. Enviar a revisión.

## Nota
- PWA funciona ya mismo (instalable desde navegador).
- Para tiendas se requiere cuenta de desarrollador, firmas/certificados y cumplir políticas de cada tienda.
