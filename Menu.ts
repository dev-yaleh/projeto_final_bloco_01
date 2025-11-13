import readlinesync = require("readline-sync")
import { colors } from "./src/util/Colors";
import { Instrumentos } from "./src/model/Instrumentos";
import { Guitarras } from "./src/model/Guitarras";
import { InstrumentosController } from "./src/model/controller/InstrumentosController";
import { read } from "fs";

export function main(){

    // Instancia da Classe InstrumentosController
    let instrumentos: InstrumentosController = new InstrumentosController()

    // Variáveis Auxiliares
    let opcao, preco, numero: number
    let nome, marca, tipo, cor, orientacaoDaMao: string 

    /*Objeto da Classe Guitarra (Filha)
    const guitarras: Guitarras = new Guitarras("Les Paul", "Guitarra", "Strinberg", "Black Piano", 2500, "Destro")
    guitarras.visualizar()*/

    let Inst1: Guitarras = new Guitarras ("Les Paul", "Guitarra", "Strinberg", "Black Piano", 2500, 1,"Destro",)

    // Laço de Repetição
    while(true){
        
        console.log(colors.bg.black, colors.fg.cyan,
            "\n******************************************************");
        console.log("                                                      ");
        console.log("                   Yah's Music Soul                   ");
        console.log("                                                      ");
        console.log("******************************************************");
        console.log("                                                      ");
        console.log("               1 - Cadastrar Produto                  ");
        console.log("               2 - Listar todos os Produtos           ");
        console.log("               3 - Buscar Produto por SKU (n°)        ");
        console.log("               4 - Atualizar Dados do Produto         ");
        console.log("               5 - Deletar Produto                    ");
        console.log("               6 - Sair                               ");
        console.log("                                                      ");
        console.log("******************************************************");
        console.log("                                                      ");

        console.log("Entre com a opção desejada: ", colors.reset);
        opcao = readlinesync.questionInt("");

    // Laço Condicional
        if (opcao == 6) {
            console.log("\nYah's Music Soul - A alma da sua música começa aqui!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCadastrar Produtos\n\n");
                
                console.log("Digite o Nome do Insrumento: ")
                nome = readlinesync.question("")

                console.log("Digite o Tipo de Instrumento: ")
                tipo = readlinesync.question("")

                console.log("Digite a Marca do Instrumento: ")
                marca = readlinesync.question("")

                console.log("Digite a Cor do Instrumento: ")
                cor = readlinesync.question("")

                console.log("Digite o preço do Instrumento (R$): ")
                preco = readlinesync.questionFloat("")

                console.log("Qual a orintação da mão do Instrumento: ")
                orientacaoDaMao = readlinesync.question("")

                instrumentos.cadastrar(new Guitarras(nome, tipo, marca, cor, preco, instrumentos.gerarNumero(), orientacaoDaMao))
                
                keyPress()
                break;
            case 2:
                console.log("\n\nListar todos os Produtos\n\n");

                instrumentos.listarTodas()

                keyPress()
                break;
            case 3:
                console.log("\n\nBuscar Produto por SKU (n°)\n\n");
                
                console.log("Digite número do Instrumento: ")
                numero = readlinesync.questionInt("")
                instrumentos.procurarPorNumero(numero)

                keyPress()
                break;
            case 4:
                console.log("\n\nAtualizar Dados do Produto\n\n");
                
                console.log("Digite o número do Instrumento: ")
                numero = readlinesync.questionInt("")

                let instrumento = instrumentos.buscaNoArray(numero)

                if(instrumento != null){

                    console.log("Digite o Nome do Insrumento: ")
                    nome = readlinesync.question("")
                   
                    console.log("Digite o Tipo de Instrumento: ")
                    tipo = readlinesync.question("")

                    console.log("Digite a Marca do Instrumento: ")
                    marca = readlinesync.question("")

                    console.log("Digite a Cor do Instrumento: ")
                    cor = readlinesync.question("")

                    console.log("Digite o preço do Instrumento (R$): ")
                    preco = readlinesync.questionFloat("")

                    console.log("Qual a orintação da mão do Instrumento: ")
                    orientacaoDaMao = readlinesync.question("")

                    instrumentos.atualizar(new Guitarras(nome, tipo, marca,cor,preco,numero,orientacaoDaMao))

                }else{
                    console.log(colors.fg.red, "\nO Instrumento número: " + numero +
                            " não foi encontrado!", colors.reset)
                }

                keyPress()
                break;
            case 5:
                console.log("\n\nDeletar Produto\n\n");
                    console.log("Digite o Número do Instrumento: ")
                    numero = readlinesync.questionInt("")
                    instrumentos.deletar(numero)


                keyPress()
                break
            case 6:
                console.log("\n\nSair\n\n");

                keyPress()
                break
            
            default:
                console.log("\nOpção Inválida! Escolha opções entre 1 e 5.\n");
            
                keyPress()
                break
            }
    }
}

// Função com os Dados do Dev.
export function sobre(): void {
    console.log("\n******************************************************");
    console.log("Projeto Desenvolvido por: Yaleh Nóbrega");
    console.log("Yaleh Nóbrega - dev.yaleh@gmail.com");
    console.log("github.com/dev-yaleh");
    console.log("******************************************************");
}

function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

main();