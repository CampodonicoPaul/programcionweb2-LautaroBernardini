// ### **1. Obtener los usuarios activos**
// **Enunciado:** Crear una función que devuelva todos los usuarios que estén activos (`activo: true`).

import usuarios from "./usuarios.js";

const botonEj4 = document.getElementById("boton4");
const lista4 = document.getElementById("lista4");
function listaActivos() { 
   return usuarios.filter((p) => p.activo);
}

botonEj4.addEventListener("click", () => {
  const listaActiv = listaActivos();

  listaActiv.forEach((e) => {
  const li = document.createElement("li");
  li.textContent = e.nombre;
  lista4.appendChild(li);})
});
