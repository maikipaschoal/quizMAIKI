const question = [
    {
        question: "No gerenciamento de escopo, o que define o Escopo do Produto?",
        answers: [
            {text: "A) O trabalho realizado para entregar um produto com as características especificadas", correct: false},
            {text: "B) As características e funções que descrevem um produto, serviço ou resultado.", correct: true},
            {text: "C) O cronograma de entrega das funcionalidades ao cliente.", correct: false},
            {text: "D) A lista de custos associados a fabricação do produto.", correct: false},
        ]
    },
    {
        question: "Qual é o principal objetivo da Estrutura Analítica do Projeto (EAP)?",
        answers: [
            {text: "A) Decompor o trabalho do projeto em partes menores e mais gerenciáveis.", correct: true},
            {text: "B) Listar todos os riscos identificados no início do planejamento", correct: false},
            {text: "C) Definir a sequência lógica das atividades no tempo.", correct: false},
            {text: "D) Substituir o cronograma detalhado em projetos ágeis.", correct: false},
        ]
    },
    {
        question: "O que define a 'Linha de Base do Escopo'?",
        answers: [
            {text: "A) Apenas o contrato assinado pelo cliente e o patrocinador.", correct: false},
            {text: "B) O orçamento total aprovado para a execução das tarefas. fire", correct: false},
            {text: "C) A Declaração do Escopo, a EAP e o Dicionário da EAP.", correct: true},
            {text: "D) A lista de requisitos funcionais e o manual do usuário.", correct: false},
        ] 
    },
    {
       question: "O que é 'Gold Plating' em gestão de projetos?",
        answers: [
            {text: "A) Cobrir os componentes do servidor com materiais de alta qualidade.", correct: false},
            {text: "B) Entregar o projeto exatamente no prazo e custo combinados.", correct: false},
            {text: "C) Entregar funcionalidades extras que não foram solicitadas pelo cliente.", correct: true},
            {text: "D) O uso de metodologias de luxo para projetos de baixo custo.", correct: false}, 
        ]
    },
    {
        question: "O que significa Escopo Negativo?",
        answers: [
            {text: "A) Quando o projeto dá prejuízo financeiro para a empresa.", correct: false},
            {text: "B) Erros de programação que impedem o funcionamento do sistema.", correct: false},
            {text: "C) O que está explicitamente fora das fronteiras e entregas do projeto.", correct: true},
            {text: "D) Atividades que foram excluídas por falta de tempo.", correct: false}, 
        ]
    },
    {
        question: "No contexto de escopo, o que é um Pacote de Trabalho?",
        answers: [
            {text: "A) Um arquivo ZIP contendo o código-fonte do sistema.", correct: false},
            {text: "B) A fase final de encerramento de um projeto.", correct: false},
            {text: "C) O nível mais baixo da EAP onde o custo e a duração podem ser estimados.", correct: true},
            {text: "D) O conjunto de todas as atividades de marketing do produto.", correct: false}, 
        ]
    },
    {
       question: "O que caracteriza o Caminho Crítico em um cronograma?",
        answers: [
            {text: "A) A sequência de tarefas com o maior custo financeiro.", correct: false},
            {text: "B) A sequência de atividades que determina a duração mínima do projeto.", correct: true},
            {text: "C) O conjunto de tarefas que o cliente considera mais importantes.", correct: false},
            {text: "D) As atividades que possuem as maiores folgas de tempo.", correct: false}, 
        ] 
    },
    {
        question: "O que é a técnica de compressão de cronograma chamada Crashing?",
        answers: [
            {text: "A) Executar tarefas em paralelo para ganhar tempo.", correct: false},
            {text: "B) Adicionar recursos para reduzir a duração das atividades.", correct: true},
            {text: "C) Deletar as tarefas menos importantes para acabar logo.", correct: false},
            {text: "D) O momento em que o servidor de hospedagem para de funcionar.", correct: false}, 
        ]
    },
    {
       question: "O que é a técnica de Fast Tracking?",
        answers: [
            {text: "A) Executar em paralelo atividades que deveriam ser sequenciais.", correct: true},
            {text: "B) Aumentar a velocidade de digitação dos programadores.", correct: false},
            {text: "C) Pular a fase de testes para entregar o projeto mais cedo.", correct: false},
            {text: "D) Contratar uma empresa externa para fazer o trabalho rápido.", correct: false}, 
        ] 
    },
    {
        question: "Qual técnica de estimativa usa os valores Otimista, Pessimista e Mais Provável?",
        answers: [
            {text: "A) Estimativa Análoga.", correct: false},
            {text: "B) Estimativa Paramétrica.", correct: false},
            {text: "C) Estimativa de Três Pontos (PERT).", correct: true},
            {text: "D) Opinião Especializada de um único consultor.", correct: false}, 
        ]
    },
    {
        question: "O que é Folga Livre em uma atividade?",
        answers: [
            {text: "A) O tempo que o gerente de projeto tem para descansar.", correct: false},
            {text: "B) O tempo que uma atividade pode atrasar sem atrasar a próxima tarefa.", correct: true},
            {text: "C) O prazo total de entrega do projeto definido no contrato.", correct: false},
            {text: "D) O tempo reservado para feriados e finais de semana.", correct: false}, 
        ]
    },
    {
        question: " O que representa um Marco (Milestone) no cronograma?",
        answers: [
            {text: "A) Uma tarefa que leva muito tempo para ser concluída.", correct: false},
            {text: "B) O nome do desenvolvedor principal do projeto.", correct: false},
            {text: "C) Um evento significativo com duração zero.", correct: true},
            {text: "D) A distância física entre o escritório e o cliente.", correct: false}, 
        ]
    },
    {
        question: "O que é a Reserva de Contingência na gestão de custos?",
        answers: [
            {text: "A) Valor usado apenas se o cliente desistir do contrato.", correct: false},
            {text: "B) Dinheiro guardado para o lucro final da empresa.", correct: false},
            {text: "C) Orçamento exclusivo para festas de encerramento do projeto.", correct: false},
            {text: "D)Verba destinada a riscos identificados que podem ocorrer.", correct: true}, 
        ]
    },
    {
        question: "O que é o IDC (Índice de Desempenho de Custos)?",
        answers: [
            {text: "A) A soma de todos os gastos com hardware no mês.", correct: false},
            {text: "B) Uma razão entre o Valor Agregado e o Custo Real (VA / CR).", correct: true},
            {text: "C) O preço médio das horas extras da equipe de TI.", correct: false},
            {text: "D) A porcentagem de imposto paga sobre o projeto.", correct: false}, 
        ]
    },
    {
        question: "O que significa um IDC de 1,1?",
        answers: [
            {text: "A) O projeto está exatamente no orçamento planejado.", correct: false},
            {text: "B) O projeto está gastando 10% a mais do que o previsto.", correct: false},
            {text: "C) O projeto está totalmente parado por falta de verba.", correct: true},
            {text: "D) O projeto está abaixo do orçamento (gastando menos do que o previsto).", correct: false}, 
        ]
    },
    {
        question: "O que é o Custo Real (CR) na análise de valor agregado?",
        answers: [
            {text: "A) O preço que o cliente pagou pelo software.", correct: false},
            {text: "B) O custo total incorrido para o trabalho realizado até o momento.", correct: true},
            {text: "C) O valor que o gerente imagina que vai gastar no futuro.", correct: false},
            {text: "D) O salário bruto somado de todos os estagiários.", correct: false}, 
        ]
    },
    {
        question: "O que é o Valor Agregado (VA)?",
        answers: [
            {text: "A) O valor do trabalho realizado em termos do orçamento aprovado.", correct: true},
            {text: "B) O aumento de preço do produto após uma atualização.", correct: false},
            {text: "C) O prestígio que a empresa ganha ao finalizar o projeto.", correct: false},
            {text: "D) O valor total das multas aplicadas por atrasos.", correct: false}, 
        ]
    },
    {
        question: "Qual a diferença entre Reserva de Contingência e Reserva de Gerenciamento?",
        answers: [
            {text: "A) Contingência é para o GP e Gerenciamento é para o cliente.", correct: false},
            {text: "B) Contingência é para riscos identificados; Gerenciamento é para imprevistos totais.", correct: true},
            {text: "C) Não há diferença, ambas são nomes para o lucro do projeto.", correct: false},
            {text: "D) Contingência é em dinheiro e Gerenciamento é em horas.", correct: false}, 
        ]
    },
    {
        question: "Qual estratégia de risco consiste em eliminar totalmente a ameaça?",
        answers: [
            {text: "A) Mitigar o risco.", correct: false},
            {text: "B) Aceitar o risco passivamente.", correct: false},
            {text: "C) Transferir o risco para uma seguradora.", correct: false},
            {text: "D) Prevenir (ou Evitar) o risco.", correct: true}, 
        ]
    },
    {
        question: "O que significa Mitigar um risco negativo?",
        answers: [
            {text: "A) Eliminar 100% das chances do problema acontecer.", correct: false},
            {text: "B) Fingir que o risco não existe para não estressar a equipe.", correct: false},
            {text: "C) Reduzir a probabilidade ou o impacto de um risco.", correct: true},
            {text: "D) Aumentar o risco para testar a resiliência do time.", correct: false}, 
        ]
    },
    {
        question: "O que é um Risco Positivo em gestão de projetos?",
        answers: [
            {text: "A) Um erro no código que acaba virando uma funcionalidade.", correct: false},
            {text: "B) Um problema que o gerente gosta de resolver.", correct: false},
            {text: "C) Uma oportunidade que pode trazer benefícios se ocorrer.", correct: true},
            {text: "D) A certeza absoluta de que o projeto será um sucesso.", correct: false}, 
        ]
    },
    {
        question: "O que é o Registro de Riscos?",
        answers: [
            {text: "A) Documento com a lista de riscos, análises e planos de resposta. ", correct: true},
            {text: "B) O diário onde os desenvolvedores anotam seus erros.", correct: false},
            {text: "C) A lista de senhas e acessos críticos do sistema.", correct: false},
            {text: "D) O contrato de seguro assinado pela empresa.", correct: false}, 
        ]
    },
    {
        question: " O que é a Matriz de Probabilidade e Impacto?",
        answers: [
            {text: "A) Uma tabela de multiplicação usada para calcular orçamentos.", correct: false},
            {text: "B) Ferramenta para priorizar riscos com base na chance e no efeito. ", correct: true},
            {text: "C) O organograma da empresa mostrando quem manda em quem.", correct: false},
            {text: "D) Um gráfico que mostra a velocidade da internet no escritório.", correct: false}, 
        ]
    },
    {
        question: "O que significa Transferir um risco?",
        answers: [
            {text: "A) Passar o trabalho difícil para o colega de equipe.", correct: false},
            {text: "B) Mover o servidor de uma cidade para outra.", correct: false},
            {text: "C) Passar o impacto e a responsabilidade da resposta para terceiros", correct: true},
            {text: "D) Trocar o gerente de projeto no meio da execução.", correct: false}, 
        ]
    },
    {
        question: "Qual o papel do Product Owner (PO) no framework Scrum?",
        answers: [
            {text: "A) Organizar as reuniões diárias e garantir o fluxo Scrum.", correct: false},
            {text: "B) Codificar as partes mais difíceis do sistema em PHP.", correct: false},
            {text: "C) Remover impedimentos técnicos do time de desenvolvimento.", correct: false},
            {text: "D) Maximizar o valor do produto e gerenciar o Product Backlog.", correct: true}, 
        ]
    },
    {
        question: "O que é o Sprint Backlog",
        answers: [
            {text: "A) A lista de todas as ideias que o cliente já teve na vida.", correct: false},
            {text: "B) O conjunto de itens selecionados para a Sprint atual. ", correct: true},
            {text: "C) O código-fonte que foi rejeitado nos testes de qualidade.", correct: false},
            {text: "D) O manual de instruções do software FJITech.", correct: false}, 
        ]
    },
    {
        question: "Qual o principal objetivo da Daily Scrum?",
        answers: [
            {text: "A) Cobrar produtividade e punir quem está atrasado.", correct: false},
            {text: "B) Discutir novos contratos e vendas da empresa.", correct: false},
            {text: "C) Sincronizar as atividades e identificar impedimentos. ", correct: true},
            {text: "D) Fazer uma festa diária para motivar os programadores.", correct: false}, 
        ]
    },
    {
        question: "O que acontece na cerimônia Sprint Review?",
        answers: [
            {text: "A) O time discute como melhorar o relacionamento entre as pessoas.", correct: false},
            {text: "B) Uma prova escrita para testar os conhecimentos da equipe.", correct: false},
            {text: "C) O cancelamento formal do projeto por falta de qualidade.", correct: false},
            {text: "D) A inspeção do incremento entregue e adaptação do Backlog.", correct: true}, 
        ]
    },
    {
        question: "O que significa o termo Timebox no Scrum?",
        answers: [
            {text: "A) Um período de tempo fixo para a realização de um evento. ", correct: true},
            {text: "B) A caixa de ferramentas física usada pelos desenvolvedores.", correct: false},
            {text: "C) O tempo total que o cliente leva para pagar a fatura.", correct: false},
            {text: "D) Uma técnica de estimativa baseada em caixas de papelão.", correct: false}, 
        ]
    },
    {
        question: "Qual a função principal do Scrum Master?",
        answers: [
            {text: "A) Mandar em todo mundo e definir os salários da equipe.", correct: false},
            {text: "B) Escrever os requisitos do cliente e aprovar o design.", correct: false},
            {text: "C) Garantir que o Scrum seja seguido e remover impedimentos.", correct: true},
            {text: "D) Substituir o programador quando este fica doente.", correct: false}, 
        ]
    },
    {
        question: "O que é o Gráfico de Burndown?",
        answers: [
            {text: "A) Representação visual do trabalho restante versus o tempo da Sprint. ", correct: true},
            {text: "B) Um gráfico que mostra quantos computadores queimaram no mês.", correct: false},
            {text: "C) A lista de custos que queimam o orçamento do projeto.", correct: false},
            {text: "D) O mapa de calor da interface do usuário (UI).", correct: false},  
        ]
    },
    {
        question: "O que é o foco da cerimônia Sprint Retrospective?",
        answers: [
            {text: "A) Apresentar as funcionalidades prontas para o cliente.", correct: false},
            {text: "B) Definir quais tarefas entrarão na próxima Sprint.", correct: false},
            {text: "C) Melhorar processos, ferramentas e relações do time.", correct: true},
            {text: " D) Reclamar do café e das cadeiras do escritório.", correct: false}, 
        ]
    },
    {
        question: "O que é o Dicionário da EAP?",
        answers: [
            {text: "A) Um glossário com termos técnicos de programação e design.", correct: false},
            {text: "B) Um documento que detalha o trabalho, responsáveis e critérios de cada pacote da EAP.", correct: true},
            {text: "C) O manual de instalação do software para o cliente final.", correct: false},
            {text: "D) Uma lista de palavras proibidas na comunicação do projeto.", correct: false},
        ]
    },
];


const startBtn = document.getElementById('start-btn');
const welcomeScreen = document.getElementById('welcome-screen');

startBtn.addEventListener('click', () => {
    welcomeScreen.style.display = 'none';
});

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    shuffleArray(question); 
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = question[currentQuestionIndex];
    let questionNO = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNO + ". " + currentQuestion.question;
    
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    const percentage = Math.round((score / question.length) * 100);
    questionElement.innerHTML = `Você acertou ${score} de ${question.length} questões! <br><br> Aproveitamento: ${percentage}%`;
    nextButton.innerHTML = "Jogar Novamente";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < question.length){
        showQuestion();
    }else{
        showScore();   
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < question.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});

startQuiz();