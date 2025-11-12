# FinoFino

Aplicación móvil desarrollada con **Expo** y **React Native** para afinar guitarra, bajo, ukelele y violín. Usa `react-native-pitch-detector` (módulo nativo) para detectar la frecuencia desde el micrófono.

> 💡 **Nota:** Esta aplicación fue desarrollada como trabajo práctico para la materia **Comunicación de Datos** de la **UTN**.

---

## Requisitos (resumido)

- Node.js v18+
- Expo CLI: `npm install -g expo-cli` (opcional, útil en desarrollo)
- EAS CLI para builds en la nube: `npm install -g eas-cli`
- JDK 17 (para builds Android locales)
- Android SDK (instalado por Android Studio)
- En iOS: Xcode (si compilás para iOS)
- Cable USB + teléfono con Depuración USB (modo desarrollador) para pruebas locales

---

## Variables de entorno (Windows)

Configurar **exactamente** estas variables en las variables de entorno del sistema:

- `JAVA_HOME` → ruta al JDK 17, por ejemplo:
  ```
  C:\Program Files\Eclipse Adoptium\jdk-17.0.17.10-hotspot
  ```

- `ANDROID_HOME` o `ANDROID_SDK_ROOT` → ruta al Android SDK, por ejemplo:
  ```
  C:\Users\<TU_USUARIO>\AppData\Local\Android\Sdk
  ```

- Añadir al `PATH` (agregar estas entradas):
  ```
  %ANDROID_HOME%\platform-tools
  %ANDROID_HOME%\emulator
  %ANDROID_HOME%\tools
  %ANDROID_HOME%\tools\bin
  %JAVA_HOME%\bin
  ```

Verificar en consola:
```bash
echo %JAVA_HOME%
echo %ANDROID_HOME%
adb --version
java -version
```

---

## Dependencias nativas y permisos necesarios

`react-native-pitch-detector` es un módulo nativo. Para que funcione correctamente:

### 1) Instalar librerías
```bash
npm install react-native-pitch-detector
npm install react-native-permissions@3
```

Si estás en macOS/iOS:
```bash
npx pod-install
```

### 2) Permisos Android
- En un proyecto **bare** o después de `expo prebuild` (carpeta `android/app/src/main/AndroidManifest.xml`) asegurate de tener:
```xml
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```

- Si estás en **Expo managed** y vas a usar `expo prebuild` o `EAS Build`, podés declarar permisos en `app.json` / `app.config.js`:
```json
"expo": {
  "android": {
    "permissions": ["RECORD_AUDIO"]
  }
}
```

### 3) iOS
- En `Info.plist` (proyecto iOS), agregá:
```xml
<key>NSMicrophoneUsageDescription</key>
<string>La app necesita acceder al micrófono para detectar el tono</string>
```
- En `package.json` (para Expo prebuild) agregar:
```json
"reactNativePermissionsIOS": ["Microphone"]
```

---

## Dos formas de probar / distribuir

### Opción A — **Subir a Expo (EAS Build)** — recomendado si no querés lidiar con SDKs locales
1. Instalar EAS CLI:
```bash
npm install -g eas-cli
```
2. Login:
```bash
eas login
```
3. Configurar el proyecto:
```bash
eas build:configure
```
4. Subir build para Android (AAB o APK según profile):
```bash
eas build -p android --profile preview
```
- EAS compilará en la nube; al terminar te dará un enlace para descargar el `.apk`/`.aab`.  
- Es la forma más sencilla para librerías nativas, porque la compilación cloud ya tiene NDK/CMake/NDK versioning controlado.

### Opción B — **Compilar y probar localmente** (requiere SDK/JDK configurados)
1. Instalar dependencias:
```bash
npm install
```
2. Prebuild (genera proyectos nativos):
```bash
npx expo prebuild
```
3. Asegurarte que:
   - `JAVA_HOME`, `ANDROID_HOME`/`ANDROID_SDK_ROOT` estén configurados.
   - `adb devices` muestre tu teléfono conectado.
4. Ejecutar en el dispositivo:
```bash
npx expo run:android
```
- Este comando compilará y instalará la app en tu dispositivo. Si falla en la compilación (errores de C++/NDK), revisá versión de NDK y CMake en el SDK Manager (Android Studio).

---

## Notas específicas sobre `react-native-pitch-detector`

Documentacion Oficial: [`react-native-pitch-detector`](https://1fabiopereira.github.io/react-native-pitch-detector/docs/usage)

- Es un módulo nativo que expone: `start()`, `stop()`, `addListener()`, `removeListener()`.
- **Recomendación**: usar **EAS Build** para obtener APKs con la configuración nativa correcta sin pelear con versiones de NDK/CMake.
- Si compilás localmente y aparecen errores relacionados con `ndk`, `CMake` o símbolos indefinidos (`__cxa_throw`, etc.), es muy probable que:
  - Falte la versión de NDK requerida por alguna dependencia.
  - O que el proyecto requiere una configuración adicional en `android/gradle.properties` o `android/build.gradle`.
- En caso de errores nativos, pegá el log de `gradlew` y te indico qué revisar (NDK versión, `packagingOptions`, `cxx` flags, etc.).
