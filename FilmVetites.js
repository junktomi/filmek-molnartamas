export class FilmVetites{
    constructor(cim, korhatar, mufaj, ido){
        this.cim = cim;
        this.korhatar = korhatar;
        this.mufaj = mufaj;
        this.ido = ido;        
    }

    toString() {
            return `Film címe: ${this.cim}, korhatára: ${this.korhatar}, műfaja: ${this.mufaj}, kezdési ideje: ${this.ido}`
        }
}