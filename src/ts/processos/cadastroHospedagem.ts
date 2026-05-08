import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"
import Hospedagem from "../modelos/hospedagem"
import Cliente from "../modelos/cliente"

export default class CadastroHospedagem extends Processo {
    processar(): void {
        console.clear()
        const armazem = Armazem.InstanciaUnica

        // Selecionar acomodação
        const acomodacoes = armazem.Acomodacoes
        if (acomodacoes.length === 0) {
            console.log('Nenhuma acomodação cadastrada.')
            return
        }

        console.log('Acomodações disponíveis:')
        acomodacoes.forEach((ac, i) => {
            console.log(`  ${i + 1}. ${ac.NomeAcomadacao} (cap. ${ac.CapacidadeMaxima} hóspedes)`)
        })

        const idxAcomodacao = this.entrada.receberNumero('Selecione a acomodação (número):') - 1
        if (idxAcomodacao < 0 || idxAcomodacao >= acomodacoes.length) {
            console.log('Opção inválida.')
            return
        }

        const acomodacaoEscolhida = acomodacoes[idxAcomodacao]
        const hospedagem = new Hospedagem(acomodacaoEscolhida)

        // Selecionar titular
        const clientes = armazem.Clientes
        if (clientes.length === 0) {
            console.log('Nenhum cliente cadastrado.')
            return
        }

        console.log('\nClientes titulares disponíveis:')
        clientes.forEach((cl, i) => {
            console.log(`  ${i + 1}. ${cl.Nome} (${cl.NomeSocial})`)
        })

        const idxTitular = this.entrada.receberNumero('Selecione o titular (número):') - 1
        if (idxTitular < 0 || idxTitular >= clientes.length) {
            console.log('Opção inválida.')
            return
        }

        const titular = clientes[idxTitular]
        hospedagem.adicionarHospede(titular)

        // Selecionar dependentes
        if (titular.Dependentes.length > 0) {
            console.log('\nDependentes do titular:')
            titular.Dependentes.forEach((dep, i) => {
                console.log(`  ${i + 1}. ${dep.Nome} (${dep.NomeSocial})`)
            })
            console.log('  0. Não adicionar dependentes')

            let adicionando = true
            while (adicionando && hospedagem.Hospedes.length < acomodacaoEscolhida.CapacidadeMaxima) {
                const idxDep = this.entrada.receberNumero('Adicionar dependente (0 para encerrar):') - 1
                if (idxDep === -1) {
                    adicionando = false
                } else if (idxDep >= 0 && idxDep < titular.Dependentes.length) {
                    const dep = titular.Dependentes[idxDep]
                    const jaAdicionado = hospedagem.Hospedes.includes(dep)
                    if (jaAdicionado) {
                        console.log('Dependente já adicionado.')
                    } else {
                        hospedagem.adicionarHospede(dep)
                        console.log(`${dep.Nome} adicionado.`)
                    }
                } else {
                    console.log('Opção inválida.')
                }
            }
        }

        armazem.Hospedagens.push(hospedagem)
        console.log('\nHospedagem registrada com sucesso!')
    }
}