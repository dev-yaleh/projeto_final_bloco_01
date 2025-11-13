import { Instrumentos } from "./Instrumentos";

export class Guitarras extends Instrumentos{

    private _orientacaoDaMao: string
    
    constructor(nome: string, tipo: string, marca: string, cor: string, preco: number, numero: number, orientacaoDaMao: string){
        super(nome, tipo, marca,cor, preco, numero)
        this._orientacaoDaMao = orientacaoDaMao
    }

    public get orientacaoDaMao(){
        return this._orientacaoDaMao
    }
    public set orientacaoDaMao(orientacaoDaMao: string){
        this._orientacaoDaMao = orientacaoDaMao
    }

    public visualizar(): void {
        super.visualizar()
        console.log("Orientação da Mão: " + this._orientacaoDaMao)
    }

}