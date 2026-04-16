
import usuarios from "./usuarios.js";


// // Ejercicio 1 

// // function filtrarUsuarios (users){
// //     return users.filter(i => i.activo)
// // }


// // console.log(filtrarUsuarios(usuarios))





// Ej3
// // Agrupar usuarios por ciudad**
// // **Enunciado:** Crear una función que agrupe los usuarios por ciudad. El resultado debe ser un objeto cuyas claves sean las ciudades y los valores arrays con los nombres de los usuarios que viven allí.


// // function agrupacion (arr){
// //     return arr.reduce((acumulador,user) => {
// //         if (!acumulador[user.ciudad]) {
// //             acumulador[user.ciudad] =[]
// //         }
// //         acumulador[user.ciudad].push([user.nombre])

// //         return acumulador
// //     })
// // }

// // console.log(agrupacion(usuarios))




// *4. Calcular el promedio de edad de los usuarios activos**
// **Enunciado:** Crear una función que calcule el promedio de edad de los usuarios que están activos.

function calcularProm (arrray){
    const activos = arrray.filter(i=> i.activo)

    activos((acu, i) => {
        acu + i.edad 
    })

}
 
console.log(calcularProm(usuarios))