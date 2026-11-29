
function calcular() {

    // Pegando os nomes digitados
    let nome1 = document.getElementById("nome1").value;
    let nome2 = document.getElementById("nome2").value;

    // Transformando os nomes em letras minúsculas
    nome1 = nome1.toLowerCase().trim();
    nome2 = nome2.toLowerCase().trim();

    let porcentagem = 0;

    // Verificando se os dois nomes são os escolhidos
    if (
        (nome1 === "nicolle" && nome2 === "livia") ||
        (nome1 === "livia" && nome2 === "nicolle")
    ) {
        porcentagem = 100;
    } else {
        porcentagem = 0;
    }

    // Mostrando o resultado na tela
    document.getElementById("resultado").innerText =
        porcentagem + "% de compatibilidade ";
}
