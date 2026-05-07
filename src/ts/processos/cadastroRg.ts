import Processo from "../abstracoes/processo";
import { TipoDocumento } from "../enumeracoes/TipoDocumento";
import Cliente from "../modelos/cliente";
import Documento from "../modelos/documento";

export default class CadastroRg extends Processo {
    private cliente: Cliente
    constructor(cliente: Cliente) {
        super()
        this.cliente = cliente
    }

    processar(): void {
        let numero = ''

        while (true) {
            numero = this.entrada.receberTexto('Qual o número do RG? (somente números)')

            if (!numero) {
                console.log('RG obrigatório.')
                continue
            }

            numero = numero.trim()

            if (!/^\d+$/.test(numero)) {
                console.log('Digite apenas números.')
                continue
            }

            // só quantidade, sem rgs reais
            if (numero.length !== 9) {
                console.log('RG deve conter 9 dígitos.')
                continue
            }

            break
        }

        // mascara
        let rgFormatado = numero.replace(
            /(\d{2})(\d{3})(\d{3})(\d{1})/,
            '$1.$2.$3-$4'
        )

        let dataExpedicao = this.entrada.receberData(
            'Qual a data de expedição do documento?'
        )

        let rg = new Documento(
            rgFormatado,
            TipoDocumento.RG,
            dataExpedicao
        )

        this.cliente.Documentos.push(rg)
    }
}