import * as readline from 'node:readline/promises';
import fs from "node:fs"
import { FilmVetites } from './FilmVetites.js';

export async function ujFilm() {
    const rl = readline.createInterface({input: process.stdin,output: process.stdout,});
    let cim = await rl.question("Add meg a film címét: ")
    let mufaj = (await rl.question("Add meg a műfaját: ")).toLowerCase()
    let korhatar = ""
    if(mufaj === "horror"){
        korhatar = 18
    }else{
        korhatar = parseInt(await rl.question("Add meg a korhatárt(ha nincs, 0): "))
    }
    let ido = await rl.question("Mikor kezdődik a film?(óó:pp): ")
    rl.close()

    return new FilmVetites(cim, korhatar, mufaj, ido)
}

export async function beolvas() {
    let lista = []

    let szoveg = fs.readFileSync("filmek.csv").toString()
    szoveg.split("\r\n").splice(1).forEach(sor => {
        let adatok = sor.split(";")
        lista.push(new FilmVetites(adatok[0], parseInt(adatok[1]), adatok[2], adatok[3]))
    })
    
    return lista
}