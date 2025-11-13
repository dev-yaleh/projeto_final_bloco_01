export abstract class Instrumentos {

    private _nome: string
    private _tipo: string
    private _marca: string
    private _cor: string
    private _preco: number
    private _numero: number

    constructor(nome: string, tipo: string, marca: string, cor: string, preco: number, numero: number){
        this._nome = nome
        this._tipo = tipo
        this._marca = marca
        this._cor = cor
        this._preco = preco
        this._numero = numero
    }

    public get nome(){
        return this._nome
    }
    public set nome(nome: string){
        this._nome = nome
    }

    public get tipo(){
        return this._tipo
    }
    public set tipo(tipo: string){
        this._tipo = tipo
    }

    public get marca(){
        return this._marca
    }
    public set marca(marca: string){
        this._marca = marca
    }

    public get cor(){
        return this._cor
    }
    public set cor(cor: string){
        this._cor = cor
    }
    
    public get preco(){
        return this._preco
    }
    public set preco(preco: number){
        this._preco = preco
    }

    public get numero(){
        return this._numero
    }
    public set numero(numero: number){
        this._numero = numero
    }

    public visualizar(): void{
        console.log("\n\n*****************************************************");
        console.log("Informações do Produto:");
        console.log("*****************************************************");
        console.log("SKU do Produto (n°): " + this._numero)
        console.log("Nome do Produto: " + this._nome);
        console.log("Tipo do Produto: " + this._tipo);
        console.log("Marca do Produto: " + this._marca);
        console.log("Cor do Produto: " + this._cor);
        console.log("Preço: R$" + this._preco.toFixed(2));

    }

}