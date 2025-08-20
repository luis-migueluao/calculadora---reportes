let prestamosArr = []; // arreglo global

function calcularCuota() {
  let nombre = document.getElementById("nombre").value.trim();
  let prestamo = parseFloat(document.getElementById("prestamo").value);
  let meses = parseInt(document.getElementById("meses").value);
  let interesAnual = parseFloat(document.getElementById("interes").value) / 100;

  if (!nombre || isNaN(prestamo) || isNaN(meses) || isNaN(interesAnual)) {
    alert("⚠️ Ingresa todos los datos correctamente");
    return;
  }

  let i = interesAnual / 12;
  let cuota = prestamo * ((Math.pow(1 + i, meses) * i) / (Math.pow(1 + i, meses) - 1));
  cuota = parseFloat(cuota.toFixed(2));

  prestamosArr.push({ nombre, prestamo, meses, interes: interesAnual, cuota });

  document.getElementById("resultado").value =
    `${nombre} debe pagar $${cuota} cada mes por el préstamo de $${prestamo} a ${meses} meses con el interés del ${(interesAnual*100).toFixed(2)}%.`;
}

function mostrarDatos() {
  let texto = prestamosArr.map(obj =>
    `${obj.nombre} | Préstamo: $${obj.prestamo} | Meses: ${obj.meses} | Interés: ${(obj.interes*100).toFixed(2)}% | Cuota: $${obj.cuota}`
  ).join("\n");
  document.getElementById("reportes").value = texto || "No hay datos almacenados.";
}

// === REPORTES ===
function sumatoriaCuotas() {
  let total = prestamosArr.reduce((acc, obj) => acc + obj.cuota, 0);
  document.getElementById("reportes").value = `Sumatoria de cuotas: $${total.toFixed(2)}`;
}

function cuotasMayores300k() {
  let filtrados = prestamosArr.filter(obj => obj.cuota > 300000);
  document.getElementById("reportes").value = JSON.stringify(filtrados, null, 2);
}

function prestamosMenor1anio() {
  let filtrados = prestamosArr.filter(obj => obj.meses < 12);
  document.getElementById("reportes").value = JSON.stringify(filtrados, null, 2);
}

function prestamoMayor5M() {
  let encontrado = prestamosArr.find(obj => obj.prestamo > 5000000);
  document.getElementById("reportes").value = encontrado ? JSON.stringify(encontrado, null, 2) : "Ninguno encontrado.";
}

function interesMenor2() {
  let encontrado = prestamosArr.find(obj => obj.interes < 0.02);
  document.getElementById("reportes").value = encontrado ? JSON.stringify(encontrado, null, 2) : "Ninguno encontrado.";
}

function incrementarCuotas() {
  prestamosArr = prestamosArr.map(obj => ({ ...obj, cuota: obj.cuota + 90000 }));
  mostrarDatos();
}

function disminuirPrestamos() {
  prestamosArr = prestamosArr.map(obj => ({ ...obj, prestamo: obj.prestamo - 90000 }));
  mostrarDatos();
}

function soloCuotas() {
  let cuotas = prestamosArr.map(obj => obj.cuota);
  document.getElementById("reportes").value = "Arreglo de cuotas: " + JSON.stringify(cuotas);
}