import Acomodacao from "./acomodacao"
import Cliente from "./cliente"

export default class Hospedagem {
    private acomodacao: Acomodacao
    private hospedes: Cliente[] = []

    constructor(acomodacao: Acomodacao) {
        this.acomodacao = acomodacao
    }

    public get Acomodacao() { return this.acomodacao }
    public get Hospedes() { return this.hospedes }

    public adicionarHospede(cliente: Cliente): boolean {
        if (this.hospedes.length >= this.acomodacao.CapacidadeMaxima) {
            console.log(`Capacidade máxima da acomodação atingida (${this.acomodacao.CapacidadeMaxima} hóspedes).`)
            return false
        }
        this.hospedes.push(cliente)
        return true
    }
}