const obtenido = document.getElementById("obtenido");
const total = document.getElementById("total");
const barra = document.getElementById("barra");
const porcentaje = document.getElementById("porcentaje");
const diferencia = document.getElementById("diferencia");
const error = document.getElementById("error");

function actualizar() {
  const v = parseFloat(obtenido.value);
  const t = parseFloat(total.value);

  if (isNaN(v) || isNaN(t)) {
    barra.value = 0;
    porcentaje.textContent = "0%";
    diferencia.textContent = "0";
    error.textContent = "";
    return;
  }

  if (t <= 0) {
    barra.value = 0;
    porcentaje.textContent = "0%";
    diferencia.textContent = "0";
    error.textContent = "El valor total debe ser mayor que 0.";
    return;
  }

  let p = (v / t) * 100;
  p = Math.max(0, Math.min(p, 100));

  barra.value = p;
  porcentaje.textContent = p.toFixed(2) + "%";
  diferencia.textContent = (t - v).toFixed(2);
  error.textContent = "";
}

obtenido.addEventListener("input", actualizar);
total.addEventListener("input", actualizar);