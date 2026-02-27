import { beolvas, ujFilm } from "./filmkezeles.js";

async function teszt(){
    let lista = await beolvas();
    lista.push(await ujFilm())

    console.log("A sci-fi műfajú filmek: ")
    lista.forEach(film => {
        if (film.mufaj === "sci-fi"){
            console.log(film.cim)

        }
    });
}

teszt()