# Proyecto Mobile

Biblioteca UTR con React Native y Expo. Incluye inicio de sesión, registro, catálogo, solicitudes e historial de préstamos para cuentas con rol USER.

## Desarrollo local

Copia .env.example a .env cuando lo necesites y configura el token del equipo en API_TOKEN. Para una prueba local deja EXPO_PUBLIC_API_URL vacío. La app usa el servidor de Expo como proxy durante el desarrollo.

    npm.cmd ci
    npm.cmd run dev

En un celular con Expo Go, conecta el celular y la computadora a la misma red y escanea el QR. Para un emulador Android, presiona a en la terminal de Expo. Reinicia Expo después de editar .env o metro.config.js.

## APK para Android

El APK de release usa el proxy HTTPS de Biblioteca UTR en Vercel. Para iniciar sesión y consultar la biblioteca, el celular necesita acceso a internet. Si cambias de proxy, configura EXPO_PUBLIC_API_URL con la nueva dirección antes de compilar.

## Estructura

- App.js carga src/navigation/AppNavigator.js.
- src/screens/LoginScreen.js y src/screens/CreateAccountScreen.js contienen los formularios.
- MainTabs abre el catálogo y el historial. Desde el catálogo se solicita un libro.
- Expo guarda el JWT del usuario con SecureStore y consulta la API al volver a abrir la app. El proxy agrega el token del equipo desde API_TOKEN.

## Verificación

    npm.cmd exec -- tsc --noEmit
    npm.cmd exec -- expo export --platform android

Con Expo activo, una solicitud a /api/books sin JWT devuelve 401. Una cuenta USER puede leer el catálogo, solicitar un libro y consultar sus préstamos.

## GitFlow

- main contiene las versiones estables.
- develop integra los cambios antes de una versión.
- Las ramas feature/* salen de develop y vuelven a develop.
- Las ramas release/* salen de develop y se integran en main y develop.
- Las ramas hotfix/* salen de main y se integran en main y develop.
