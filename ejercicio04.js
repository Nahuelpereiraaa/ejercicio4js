function ejecutarOpcion() {

  let opcion = document.getElementById("opciones").value;
  let mensaje = document.getElementById("mensaje");

  mensaje.className = "";

  switch (opcion) {
    case "600":
      mensaje.textContent = "✅ ¡Valido! El valor 600 esta dentro de los rangos permitidos (100-300 o 500-800) ";
      mensaje.classList.add("");
      break;
      case "900":
      mensaje.textContent = "⚠️ Invalido! El valor 900 no esta dentro de los rangos permitidos (100-300 o 500-800) ";
      mensaje.classList.add("");
      break;
    default:
      mensaje.textContent = "⚠️ No ha seleccionado ninguna opción";
      mensaje.classList.add("vacio");
      break;
  }
}
