document.getElementById("btnDobles").addEventListener("click", () => {
  const n = parseInt(document.getElementById("numDobles").value);
  document.getElementById("resultado1").innerText = crearArregloDobles(n);
});

document.getElementById("btnMayor").addEventListener("click", () => {
  const arr = document.getElementById("arregloMayor").value.split(",").map(Number);
  try {
    document.getElementById("resultado2").innerText = mayorEnArreglo(arr);
  } catch (e) {
    document.getElementById("resultado2").innerText = e.message;
  }
});

document.getElementById("btnDia").addEventListener("click", () => {
  const num = parseInt(document.getElementById("numDia").value);
  document.getElementById("resultado3").innerText = obtenerDia(num);
});

document.getElementById("btnBuscar").addEventListener("click", () => {
  const arr = document.getElementById("arregloBuscar").value.split(",").map(Number);
  const elem = parseInt(document.getElementById("elementoBuscar").value);
  try {
    document.getElementById("resultado4").innerText = buscarElemento(arr, elem);
  } catch (e) {
    document.getElementById("resultado4").innerText = e.message;
  }
});

document.getElementById("btnOrdenar").addEventListener("click", () => {
  const arr = document.getElementById("arregloOrdenar").value.split(",").map(Number);
  document.getElementById("resultado5").innerText = ordenarAscendente(arr);
});
