import { Instrumentos } from "../model/Instrumentos";

export interface InstrumentosRepository {

// CRUD dos Instrumentos
    procurarPorNumero (numero: number): void
    listarTodas(): void
    cadastrar(instrumentos: Instrumentos): void
    atualizar(instrumentos: Instrumentos): void
    deletar(numero: number): void

}