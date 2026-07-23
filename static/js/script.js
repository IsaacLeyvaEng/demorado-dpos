const audio = document.getElementById('audio');
const pantallaInicio = document.getElementById('pantalla-inicio');
const btnPlay = document.getElementById('btn-play');
const btnToggle = document.getElementById('btn-toggle');
const disco = document.getElementById('disco');
const brazo = document.querySelector('.brazo-disco');
const contenedorLetra = document.getElementById('contenedor-letra');
const barraProgreso = document.getElementById('barra-progreso');
const tiempoActual = document.getElementById('tiempo-actual');
const tiempoTotal = document.getElementById('tiempo-total');

let lineas = [];
let indiceActivo = -1;

// 1. Cargar la letra sincronizada desde static/lyrics/lyrics.json
fetch(LYRICS_URL)
  .then((res) => res.json())
  .then((data) => {
    lineas = data;
    contenedorLetra.innerHTML = lineas
      .map((linea, i) => `<p class="linea-letra" data-i="${i}">${linea.texto}</p>`)
      .join('');
  })
  .catch((err) => {
    contenedorLetra.innerHTML = '<p class="linea-letra">No se pudo cargar la letra (revisa static/lyrics/lyrics.json)</p>';
    console.error(err);
  });

// 2. Formatear segundos a mm:ss
function formatear(segundos) {
  if (isNaN(segundos)) return '0:00';
  const m = Math.floor(segundos / 60);
  const s = Math.floor(segundos % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

// 3. Botón inicial: primer click del usuario, arranca el audio (política de autoplay del navegador)
btnPlay.addEventListener('click', () => {
  audio.play();
  pantallaInicio.classList.add('oculto');
  disco.classList.add('girando');
  brazo.classList.add('activo');
  btnToggle.textContent = '⏸';
});

// 4. Botón pausa/play dentro del escenario
btnToggle.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    disco.classList.add('girando');
    brazo.classList.add('activo');
    btnToggle.textContent = '⏸';
  } else {
    audio.pause();
    disco.classList.remove('girando');
    brazo.classList.remove('activo');
    btnToggle.textContent = '▶';
  }
});

// 5. Metadata del audio (duración total, barra de progreso)
audio.addEventListener('loadedmetadata', () => {
  barraProgreso.max = audio.duration;
  tiempoTotal.textContent = formatear(audio.duration);
});

// 6. Avance del audio: mover barra, resaltar la línea activa, autoscroll
audio.addEventListener('timeupdate', () => {
  barraProgreso.value = audio.currentTime;
  tiempoActual.textContent = formatear(audio.currentTime);

  let nuevoIndice = -1;
  for (let i = 0; i < lineas.length; i++) {
    if (audio.currentTime >= lineas[i].tiempo) {
      nuevoIndice = i;
    } else {
      break;
    }
  }

  if (nuevoIndice !== indiceActivo) {
    const anterior = contenedorLetra.querySelector('.linea-letra.activa');
    if (anterior) anterior.classList.remove('activa');

    const actual = contenedorLetra.querySelector(`[data-i="${nuevoIndice}"]`);
    if (actual) {
      actual.classList.add('activa');
      actual.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    indiceActivo = nuevoIndice;
  }
});

// 7. Permitir mover la barra de progreso manualmente
barraProgreso.addEventListener('input', () => {
  audio.currentTime = barraProgreso.value;
});

// 8. Cuando la canción termina, detener el giro del disco
audio.addEventListener('ended', () => {
  disco.classList.remove('girando');
  brazo.classList.remove('activo');
  btnToggle.textContent = '▶';
});
