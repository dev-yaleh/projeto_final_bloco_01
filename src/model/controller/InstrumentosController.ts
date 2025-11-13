import { InstrumentosRepository } from "../../repository/InstrumentosRepository";
import { colors } from "../../util/Colors";
import { Instrumentos } from "../Instrumentos";

export class InstrumentosController implements InstrumentosRepository {
    
    private listaInstrumentos: Array<Instrumentos> = new Array<Instrumentos>()
    numero: number = 0
    
    
    
    procurarPorNumero(numero: number): void {
        let buscarInstrumentos = this.buscaNoArray(numero)

        if(buscarInstrumentos != null){
            buscarInstrumentos.visualizar()
        }else{
            console.log(colors.fg.red, "\nO Instrumento número: " + numero
                + " não foi encontrado!", colors.reset)
            }


    }
    listarTodas(): void {
        for(let instrumentos of this.listaInstrumentos){
            instrumentos.visualizar()
        }
    }

    cadastrar(instrumento: Instrumentos): void {
        this.listaInstrumentos.push(instrumento)
        console.log(colors.fg.green, "\nO instrumento:" + instrumento.numero
                + " foi criada com sucesso!", colors.reset)
    }

    atualizar(instrumentos: Instrumentos): void {
        let buscarInstrumentos = this.buscaNoArray(instrumentos.numero)

        if(buscarInstrumentos != null){
            this.listaInstrumentos[this.listaInstrumentos.indexOf(buscarInstrumentos)] = instrumentos
            console.log(colors.fg.green, "\nO Instrumento número: " + instrumentos.numero 
                + " foi atualizada com sucesso!", colors.reset)
        }else{
            console.log(colors.fg.red, "\nO Instrumento número: " + instrumentos.numero +
                    " não foi encontrado!", colors.reset)
        }


    }
    deletar(numero: number): void {
        let buscarInstrumentos = this.buscaNoArray(numero)
        
        if(buscarInstrumentos != null){
            this.listaInstrumentos.splice(this.listaInstrumentos.indexOf(buscarInstrumentos), 1)
            console.log(colors.fg.green, "\nO Instrumento número: " + numero +
                    " foi deletado com sucesso!", colors.reset)
        }else{
            console.log(colors.fg.red, "\nO Instrumento número: " + numero +
                " não foi encontrado!", colors.reset)
        }   

    }

  /*Checa se um Instrumento existe */
    public buscaNoArray(numero: number): Instrumentos | null{

        for(let instrumentos of this.listaInstrumentos){
            if(instrumentos.numero === numero)
                return instrumentos
        }
        return null
    }  

/* Métodos Auxiliares*/

    public gerarNumero(): number{
        return ++ this.numero
    }

}

