# Demorado / 3:30 — DPOS 🎵

Página web con reproductor de audio, letra sincronizada y tu foto en un
disco de vinilo animado. Hecha con **Python + Flask**, pensada para
desarrollarse en **VS Code** y desplegarse en **Render**, publicada
desde **GitHub**.

---

## ⚠️ Antes de empezar — 2 cosas que TÚ debes poner

Por derechos de autor, yo no puedo generar ni el archivo de audio ni el
texto de la letra de la canción. Tú debes agregar:

1. **El audio**: un archivo `demorado.mp3` que tengas derecho a usar
   (comprado, descargado con licencia, o extraído de un CD/archivo tuyo).
2. **La letra con tiempos**: editar `static/lyrics/lyrics.json` con la
   letra real y el segundo exacto en que se canta cada línea.
3. **Tu foto**: un archivo `foto.jpg`.

Más abajo te explico exactamente cómo hacer cada cosa.

---

## 📁 Estructura del proyecto

```
demorado-web/
├── app.py                     # servidor Flask
├── requirements.txt           # dependencias Python
├── Procfile                   # comando de arranque para Render
├── render.yaml                # configuración opcional de Render
├── .gitignore
├── templates/
│   └── index.html             # estructura de la página
└── static/
    ├── css/style.css          # diseño visual
    ├── js/script.js           # sincronización letra-audio
    ├── audio/
    │   └── demorado.mp3       # ← TÚ lo agregas
    ├── img/
    │   └── foto.jpg           # ← TÚ la agregas
    └── lyrics/
        └── lyrics.json        # ← TÚ escribes la letra aquí
```

---

## 1️⃣ Requisitos previos

- Tener instalado **Python 3.9+** → verifica con `python3 --version`
- Tener instalado **Visual Studio Code**
- Tener una cuenta de **GitHub**
- Tener una cuenta de **Render** (https://render.com, puedes entrar con tu GitHub)
- Tener **Git** instalado → verifica con `git --version`

---

## 2️⃣ Abrir el proyecto en VS Code

1. Descarga/copia la carpeta `demorado-web` a tu computadora, por ejemplo
   en `Escritorio/demorado-web`.
2. Abre VS Code.
3. Ve a `Archivo > Abrir carpeta...` y selecciona `demorado-web`.
4. Abre una terminal integrada: menú `Terminal > Nueva terminal`
   (o `Ctrl + ñ` / `Ctrl + \``).

---

## 3️⃣ Crear un entorno virtual e instalar dependencias

En la terminal de VS Code, dentro de la carpeta del proyecto:

```bash
# Crear entorno virtual
python3 -m venv venv

# Activarlo
# En Mac/Linux:
source venv/bin/activate
# En Windows (PowerShell):
venv\Scripts\Activate.ps1

# Instalar dependencias
pip install -r requirements.txt
```

Si todo salió bien, verás `(venv)` al inicio de la línea de tu terminal.

---

## 4️⃣ Agregar tu canción, tu letra y tu foto

### a) El audio
Copia tu archivo mp3 dentro de `static/audio/` y renómbralo exactamente
como `demorado.mp3`. Borra el archivo `COLOCA_AQUI_TU_MP3.txt` que está
ahí como marcador.

### b) La letra sincronizada
Abre `static/lyrics/lyrics.json`. Tiene este formato:

```json
[
  { "tiempo": 0,  "texto": "[Instrumental / intro]" },
  { "tiempo": 8,  "texto": "primera línea de la canción" },
  { "tiempo": 12, "texto": "segunda línea" }
]
```

- `"tiempo"` es el **segundo exacto** (puede llevar decimales, ej: `12.5`)
  en el que empieza esa línea.
- `"texto"` es la línea de letra tal cual se canta.
- Agrega tantos objetos `{ }` como líneas tenga la canción, separados por comas.

**Truco para sacar los tiempos fácil:** reproduce la canción con
cualquier reproductor que muestre el segundo actual (o usa la propia
página una vez que subas el mp3, mirando el contador de tiempo) y ve
anotando el segundo en que arranca cada línea. También existen
editores de letras tipo `.lrc` online que te ayudan a hacerlo escuchando
la canción y presionando una tecla en el momento exacto.

### c) La foto
Copia tu foto dentro de `static/img/` y renómbrala `foto.jpg`
(si es `.png`, cambia el nombre en `app.py`, línea `archivo_foto`).

---

## 5️⃣ Probar la página en tu computadora

Con el entorno virtual activado:

```bash
python app.py
```

Verás algo como:

```
Running on http://127.0.0.1:5000
```

Abre esa dirección en tu navegador (`Ctrl` + clic en el enlace, o
copiarla y pegarla). Deberías ver la pantalla de bienvenida con el
botón de play; al tocarlo, empieza la canción, el disco gira y la letra
se va resaltando.

Para detener el servidor: `Ctrl + C` en la terminal.

---

## 6️⃣ Subir el proyecto a GitHub

1. En GitHub, crea un repositorio nuevo (botón verde "New"), por ejemplo
   llamado `demorado-dpos`. **No** marques la opción de agregar README
   (ya tenemos uno).
2. Vuelve a la terminal de VS Code (dentro de la carpeta del proyecto)
   y ejecuta:

```bash
git init
git add .
git commit -m "Página de Demorado - DPOS"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/demorado-dpos.git
git push -u origin main
```

Reemplaza `TU-USUARIO` por tu usuario real de GitHub. Si te pide login,
sigue las instrucciones (puede abrir el navegador para autenticarte).

> ⚠️ Importante: si tu archivo mp3 pesa mucho (GitHub bloquea archivos
> mayores a 100 MB), tenlo en cuenta. Canciones normales en mp3 suelen
> pesar entre 3-8 MB, así que no debería haber problema.

---

## 7️⃣ Desplegar en Render

1. Entra a https://dashboard.render.com
2. Click en **"New +"** → **"Web Service"**.
3. Conecta tu cuenta de GitHub si no lo has hecho, y selecciona el
   repositorio `demorado-dpos`.
4. Configura así:
   - **Name**: `demorado-dpos` (o el que prefieras)
   - **Region**: la más cercana a ti (ej. Ohio si estás en LATAM)
   - **Branch**: `main`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
   - **Plan**: `Free`
5. Click en **"Create Web Service"**.
6. Render va a instalar todo y desplegar automáticamente. Cuando termine
   (unos 2-3 minutos), te da una URL pública tipo:
   `https://demorado-dpos.onrender.com`

Esa es la página que puedes compartir. Cada vez que hagas
`git push` a `main`, Render vuelve a desplegar solo.

> Nota: el plan gratuito de Render "duerme" el servicio si nadie lo
> visita por un rato, así que la primera carga después de estar inactivo
> puede tardar unos 20-30 segundos en despertar.

---

## 8️⃣ Cambios futuros

Cada vez que quieras actualizar algo (cambiar la foto, corregir un
tiempo de la letra, etc.):

```bash
git add .
git commit -m "Ajuste de letra"
git push
```

Render detecta el cambio y vuelve a desplegar automáticamente.

---

## 🎨 Personalizar el diseño

- Colores: al inicio de `static/css/style.css`, variable `:root`
  (`--ambar`, `--rosa`, `--negro`, `--hueso`).
- Tipografías: cambia los `font-family` en el mismo archivo (están
  cargadas desde Google Fonts en `templates/index.html`).
- Textos (título, artista): variables en `app.py`, diccionario `CONTEXTO`.

---

## 🐞 Problemas comunes

| Problema | Causa probable |
|---|---|
| No suena nada al tocar play | El navegador bloqueó el audio hasta el primer click — es normal, por eso existe la pantalla de bienvenida |
| La letra no aparece | Revisa que `lyrics.json` tenga formato JSON válido (comas, comillas) |
| Foto no se ve | El nombre del archivo no coincide con `archivo_foto` en `app.py` |
| Error 502 en Render | Revisa los "Logs" en el dashboard de Render — usualmente falta una dependencia en `requirements.txt` |
