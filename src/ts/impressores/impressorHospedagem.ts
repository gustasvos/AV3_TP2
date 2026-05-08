import Impressor from "../interfaces/impressor"
import Hospedagem from "../modelos/hospedagem"

export default class ImpressorHospedagem implements Impressor {
    private hospedagem: Hospedagem

    constructor(hospedagem: Hospedagem) {
        this.hospedagem = hospedagem
    }

    imprimir(): string {
        const acomodacao = this.hospedagem.Acomodacao
        let descricao = `Acomodação: ${acomodacao.NomeAcomadacao}\n`
            + `Capacidade: ${this.hospedagem.Hospedes.length}/${acomodacao.CapacidadeMaxima} hóspedes\n`
            + `Hóspedes:\n`

        if (this.hospedagem.Hospedes.length === 0) {
            descricao += `  (nenhum hóspede registrado)\n`
        } else {
            this.hospedagem.Hospedes.forEach((h, i) => {
                descricao += `  ${i + 1}. ${h.Nome} (${h.NomeSocial})\n`
            })
        }

        return descricao
    }
}