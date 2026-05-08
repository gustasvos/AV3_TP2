import Menu from "../interfaces/menu";

export default class MenuTipoHospedagem implements Menu {
    mostrar(): void {
        console.clear()
        console.log(`****************************`)
        console.log(`| Hospedagens`)
        console.log(`----------------------`)
        console.log(`| 1 - Registrar hospedagem`)
        console.log(`| 2 - Listar hospedagens`)
        console.log(`----------------------`)
    }
}