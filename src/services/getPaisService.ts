import {paises} from "../data/info"

export const getPais = async (id:number): Promise<String> => {
    console.log("Se llama a la funcion getPais")

    const promesa: Promise<String> = new Promise((resolve,reject)=>{
        //Vamos a simular la latencia de una peticion añadiendo delay de setTimeout
        setTimeout(() => {
           const pais =paises.find(p=>p.id ===id)?.nombre

           if(pais){
                resolve(pais)
           }else{
            reject(`Pais con id ${id} no existe`)
           }
        }, 800);
    })

    return promesa
}