import readlinesync = require("readline-sync")
import { colors } from "./src/util/Colors";
import { Instrumentos } from "./src/model/Instrumentos";
import { Guitarras } from "./src/model/Guitarras";

export function main(){

    //Variável
    let opcao: number

    //Objeto da Classe Guitarra (Filha)
    const guitarras: Guitarras = new Guitarras("Les Paul", "Guitarra", "Strinberg", "Black Piano", 2500, "Destro")
    guitarras.visualizar()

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

                break;
            case 2:
                console.log("\n\nListar todos os Produtos\n\n");

                break;
            case 3:
                console.log("\n\nBuscar Produto por SKU (n°)\n\n");

                break;
            case 4:
                console.log("\n\nAtualizar Dados do Produto\n\n");

                break;
            case 5:
                console.log("\n\nDeletar Produto\n\n");

                break
            case 6:
                console.log("\n\nSair\n\n");

                break
           default:
                console.log("\nOpção Inválida! Escolha opções entre 1 e 5.\n");
            keyPress()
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