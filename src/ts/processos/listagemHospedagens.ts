import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"
import ImpressorHospedagem from "../impressores/impressorHospedagem"
import Impressor from "../interfaces/impressor"
import 'true'

export default class ListagemHospedagens extends Processo {
    processar(): void {
        console.clear()
        const hospedagens = Armazem.InstanciaUnica.Hospedagens

        console.log('Listagem de Hospedagens')
        console.log('------------------------')

        if (hospedagens.length === 0) {
            console.log('Nenhuma hospedagem registrada.')
            return
        }

        hospedagens.forEach((hosp, i) => {
            console.log(`[${i + 1}]`)
            const impressor: Impressor = new ImpressorHospedagem(hosp)
            console.log(impressor.imprimir())
            console.log('------------------------')
        })
    }
}