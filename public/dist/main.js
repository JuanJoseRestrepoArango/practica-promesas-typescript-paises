import { getPais } from "./services/getPaisService.js";
const btn = document.getElementById("userNumber");
const salida = document.getElementById("usuarios");
const parrafo = document.getElementById("parrafo");
const getIdFromButton = () => {
    console.log("llamada a la funcion de get id from button");
    const input = prompt("Introduce un numero de usuarios");
    const id = Number(input);
    if (Number.isNaN(id)) {
        alert("No has introducido un numero ");
        return;
    }
    return id;
};
//Ejercicio 1
const findPais = async (id) => {
    console.log('llamada a la funcion find Pais');
    try {
        const pais = await getPais(id);
        console.log(pais, 'pais');
        salida.textContent = `El pais buscado es : ${pais}`;
    }
    catch (error) {
        salida.textContent = error instanceof Error ? error.message : "Error inesperado";
        console.log('error', error);
    }
};
//Ejercicio 2
const mostrarPaisThen = (id) => {
    console.log("LLamando a la funcion mostrarPaisThen");
    getPais(id).then((pais) => {
        console.log("Promise resolve, paso a then ");
        console.log(pais, "pais");
        salida.textContent = `El pais buscado es : ${pais}`;
    })
        .catch((error) => {
        console.log("Promise Rejectet, paso por el catch");
        salida.textContent = error instanceof Error ? error.message : "Error inesperado";
        console.log(error, "error");
    });
};
// //Ejercicio 3
// function mostrarPaisYRegion(id){
//     console.log("Llamada a la funcion mostrarPaisYRegion")
//     Promise.all([getPais(id),getRegion(id)])
//     .then(([pais,region])=>{
//         console.log("Promise resolve, paso por el then")
//         console.log(pais,'pais')
//         console.log(region,'region')
//         const p = document.createElement('p')
//         p.textContent = `El Pais buscado es : ${pais} con Region: ${region}`
//         salida.replaceChild(p,parrafo)      
//     })
//     .catch((error)=>{
//         console.log("Ingresando al catch")
//         console.log(error, 'error')
//         salida.textContent = error
//     })
// }
btn.addEventListener("click", () => {
    console.log("Llamada a la funcion add event listener");
    try {
        const id = getIdFromButton();
        if (id !== undefined) {
            mostrarPaisThen(id);
        }
    }
    catch (error) {
        salida.textContent = error instanceof Error ? error.message : "Error inesperado";
    }
});
