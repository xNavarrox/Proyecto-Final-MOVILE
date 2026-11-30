# Proyecto Mobile

Biblioteca UTR con React Native y Expo. Incluye autenticación, catálogo, solicitudes de préstamo, historial y panel de administración.

## Desarrollo local

Copia .env.example a .env cuando lo necesites y configura el token del equipo en API_TOKEN. Para una prueba local deja EXPO_PUBLIC_API_URL vacío. La app usa el servidor de Expo como proxy. En una distribución, configura EXPO_PUBLIC_API_URL con la URL del proxy alojado.

    npm.cmd ci
    npm.cmd run dev

En un celular con Expo Go, conecta el celular y la computadora a la misma red y escanea el QR. Para un emulador Android, presiona a en la terminal de Expo. Reinicia Expo después de editar .env o metro.config.js.

## Estructura

- App.js carga src/navigation/AppNavigator.js.
- src/screens/LoginScreen.js y src/screens/CreateAccountScreen.js contienen los formularios.
- MainTabs abre el catálogo y el historial. Desde el catálogo se solicita un libro. La pestaña Administrador requiere rol ADMIN.
- Expo guarda el JWT del usuario con SecureStore y consulta la API al volver a abrir la app. El proxy agrega el token del equipo desde API_TOKEN.

## Verificación

    npm.cmd exec -- tsc --noEmit
    npm.cmd exec -- expo export --platform android

El script de comprobación de Proyecto WEB también acepta la URL de Metro para validar 401, 403 y el acceso con ADMIN.

## GitFlow

- main contiene las versiones estables.
- develop integra los cambios antes de una versión.
- Las ramas feature/* salen de develop y vuelven a develop.
- Las ramas release/* salen de develop y se integran en main y develop.
- Las ramas hotfix/* salen de main y se integran en main y develop.
