from flask import Flask, render_template

app = Flask(__name__)

# Datos de la página (podés cambiar el título, artista y créditos acá)
CONTEXTO = {
    "titulo_cancion": "Demorado / 3:30",
    "artista": "DPOS",
    "archivo_audio": "demorado.mp3",   # debe existir en static/audio/
    "archivo_foto": "foto.jpeg",        # debe existir en static/img/
}


@app.route("/")
def home():
    return render_template("index.html", **CONTEXTO)


if __name__ == "__main__":
    # debug=True solo para desarrollo local, Render usará gunicorn
    app.run(host="0.0.0.0", port=5000, debug=True)
