// 1️⃣ Crear un arreglo de largo n, donde cada elemento es el doble del anterior
function crearArregloDobles(n) {
  let arr = [1];
  for (let i = 1; i < n; i++) {
    arr.push(arr[i - 1] * 2);
  }
  return arr;
}

// 2️⃣ Dado un arreglo de 10 números, obtener el mayor
function mayorEnArreglo(arr) {
  if (arr.length !== 10) {
    throw new Error("El arreglo debe tener exactamente 10 números");
  }
  let mayor = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > mayor) {
      mayor = arr[i];
    }
  }
  return mayor;
}

// 3️⃣ Obtener día de la semana
function obtenerDia(numero) {
  const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  if (numero < 1 || numero > 7) {
    return "Número inválido, debe ser entre 1 y 7";
  }
  return dias[numero - 1];
}

// 4️⃣ Buscar un elemento dentro de un arreglo
function buscarElemento(arr, elemento) {
  if (arr.length > 100) {
    throw new Error("El arreglo no puede tener más de 100 elementos");
  }
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === elemento) {
      return `Elemento ${elemento} encontrado en la posición ${i}`;
    }
  }
  return `Elemento ${elemento} no encontrado`;
}

// 5️⃣ Ordenar arreglo ascendentemente (burbuja)
function ordenarAscendente(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}
