function Corrigir() { //Contagem de Pontos!!
    let pontos = 0; 

    let r1 = document.getElementById("r1").value
    let r2 = document.getElementById("r2").value
    let r3 = document.getElementById("r3").value
    let r4 = document.getElementById("r4").value
    let r5 = document.getElementById("r5").value
    let r6 = document.getElementById("r6").value
    let r7 = document.getElementById("r7").value
    let r8 = document.getElementById("r8").value
    let r9 = document.getElementById("r9").value
    let r10 = document.getElementById("r10").value
    let r11 = document.getElementById("r11").value
    let r12 = document.getElementById("r12").value
    let r13 = document.getElementById("r13").value
    let r14 = document.getElementById("r14").value
    let r15 = document.getElementById("r15").value
    let r16 = document.getElementById("r16").value
    let r17 = document.getElementById("r17").value
    let r18 = document.getElementById("r18").value
    let r19 = document.getElementById("r19").value
    let r20 = document.getElementById("r20").value

    switch(r1) {
                case "B":
                    pontos++;
                    break;
            }

            // Questão 2: Qual o nome do Homem-Aranha? (Resposta: A)
            switch(r2) {
                case "A":
                    pontos++;
                    break;
            }

            // Questão 3: Qual é o nome do meu pai? (Resposta: C)
            switch(r3) {
                case "C":
                    pontos++;
                    break;
            }

            // Questão 4: Quanto é 30x10? (Resposta: A - 300)
            switch(r4) {
                case "A":
                    pontos++;
                    break;
            }

            // Questão 5: Qual é a capital do Brasil? (Resposta: A - Brasília)
            switch(r5) {
                case "A":
                    pontos++;
                    break;
            }

            // Questão 6: Quantos dias tem uma semana? (Resposta: B - 7)
            switch(r6) {
                case "B":
                    pontos++;
                    break;
            }

            // Questão 7: Qual é a cor do céu? (Resposta: A - Azul)
            switch(r7) {
                case "A":
                    pontos++;
                    break;
            }

            // Questão 8: Qual animal é o rei da selva? (Resposta: C - Leão)
            switch(r8) {
                case "C":
                    pontos++;
                    break;
            }

            // Questão 9: Quantos meses tem um ano? (Resposta: C - 12)
            switch(r9) {
                case "C":
                    pontos++;
                    break;
            }

            // Questão 10: Qual é o maior Oceano? (Resposta: A - Pacífico)
            switch(r10) {
                case "A":
                    pontos++;
                    break;
            }

            // Questão 11: Quantos lados tem um triângulo? (Resposta: C - 3)
            switch(r11) {
                case "C":
                    pontos++;
                    break;
            }

            // Questão 12: Quantos lados tem um quadrado? (Resposta: C - 4)
            switch(r12) {
                case "C":
                    pontos++;
                    break;
            }

            // Questão 13: Qual é a cor da grama? (Resposta: A - Verde)
            switch(r13) {
                case "A":
                    pontos++;
                    break;
            }

            // Questão 14: Qual é o maior país do mundo? (Resposta: C - Rússia)
            switch(r14) {
                case "C":
                    pontos++;
                    break;
            }

            // Questão 15: Qual é o menor país do mundo? (Resposta: B - Vaticano)
            switch(r15) {
                case "B":
                    pontos++;
                    break;
            }

            // Questão 16: Quanto é 15 + 15? (Resposta: C - 30)
            switch(r16) {
                case "C":
                    pontos++;
                    break;
            }

            // Questão 17: Quanto é 90x1? (Resposta: C - 90)
            switch(r17) {
                case "C":
                    pontos++;
                    break;
            }

            // Questão 18: Quantas horas tem um dia? (Resposta: B - 24)
            switch(r18) {
                case "B":
                    pontos++;
                    break;
            }

            // Questão 19: Qual é o idioma mais falado do mundo? (Resposta: C - Inglês)
            switch(r19) {
                case "C":
                    pontos++;
                    break;
            }

            // Questão 20: Qual é a cor do cavalo branco de Napoleão? (Resposta: A - Branco)
            switch(r20) {
                case "A":
                    pontos++;
                    break;
            }
    let resultado = document.getElementById("resultado"); resultado.innerHTML = 
    "<h2> Você acertou " + pontos + " de 20 questões! </h2>"
}

