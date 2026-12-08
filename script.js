document.addEventListener('DOMContentLoaded', function () {
    
    // ==========================================
    // 1. LÓGICA DO CHECKLIST PRÁTICO PARA OS PAIS
    // ==========================================
    const checkboxes = document.querySelectorAll('#checklist-pais .parent-check');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');

    function updateProgress() {
        if (!progressFill || !progressText) return;

        const total = checkboxes.length;
        const checkedCount = document.querySelectorAll('#checklist-pais .parent-check:checked').length;
        const percentage = Math.round((checkedCount / total) * 100);

        progressFill.style.width = percentage + '%';

        if (checkedCount === total) {
            progressText.textContent = `🎉 Parabéns! Todas as ${total} configurações concluídas (100%)`;
            progressText.classList.remove('text-indigo-950');
            progressText.classList.add('text-emerald-700');
        } else {
            progressText.textContent = `${checkedCount} de ${total} configurações concluídas (${percentage}%)`;
            progressText.classList.remove('text-emerald-700');
            progressText.classList.add('text-indigo-950');
        }
    }

    if (checkboxes.length > 0) {
        checkboxes.forEach(box => box.addEventListener('change', updateProgress));
    }

    // ==========================================
    // 2. LÓGICA DO MINI-JOGO "PODE OU NÃO PODE?"
    // ==========================================
    const questions = [
        {
            emoji: "🎁",
            text: "Apareceu uma janela piscando no joguinho dizendo 'Você ganhou um prêmio! Clique aqui'.",
            canDo: false,
            explanation: "Não pode! Esses avisos coloridos podem esconder vírus ou propagandas. Sempre chame um adulto."
        },
        {
            emoji: "👵",
            text: "Fazer uma chamada de vídeo com a vovó ou o vovô junto com o papai ou a mamãe.",
            canDo: true,
            explanation: "Pode sim! Conversar com a família com um adulto por perto é um jeito muito legal de usar a internet."
        },
        {
            emoji: "🏫",
            text: "Um jogador desconhecido no chat perguntou o nome da sua escola e onde você mora.",
            canDo: false,
            explanation: "Não pode! Seu nome completo, escola e endereço são segredos de herói e nunca devem ser contados."
        },
        {
            emoji: "😨",
            text: "Você clicou em um vídeo sem querer e apareceu algo assustador. Você corre para mostrar aos pais.",
            canDo: true,
            explanation: "Pode e deve! Você nunca vai levar bronca por pedir ajuda quando algo estranho aparecer na tela."
        },
        {
            emoji: "⏰",
            text: "O alarme tocou avisando que o tempo de tela acabou, mas você continua jogando escondido.",
            canDo: false,
            explanation: "Não pode! Respeitar os combinados deixa tempo livre para brincar, desenhar e descansar os olhinhos."
        }
    ];

    let currentIdx = 0;
    let score = 0;

    const qEmoji = document.getElementById('qEmoji');
    const qText = document.getElementById('qText');
    const gameStep = document.getElementById('gameStep');
    const gameScore = document.getElementById('gameScore');
    const feedbackBox = document.getElementById('feedbackBox');
    const feedbackText = document.getElementById('feedbackText');
    const btnPode = document.getElementById('btnPode');
    const btnNaoPode = document.getElementById('btnNaoPode');
    const btnNext = document.getElementById('btnNext');
    const questionArea = document.getElementById('questionArea');
    const victoryArea = document.getElementById('victoryArea');

    function renderQuestion() {
        if (!qText) return;
        const current = questions[currentIdx];
        qEmoji.textContent = current.emoji;
        qText.textContent = current.text;
        gameStep.textContent = `Pergunta ${currentIdx + 1} de ${questions.length}`;
        feedbackBox.className = 'feedback-box';
        feedbackBox.style.display = 'none';
        btnPode.disabled = false;
        btnNaoPode.disabled = false;
        btnNext.textContent = (currentIdx === questions.length - 1) ? 'Ver Meu Troféu 🏆' : 'Próximo Desafio ➡️';
    }

    window.answerGame = function(userChoice) {
        const current = questions[currentIdx];
        const isCorrect = (userChoice === current.canDo);

        btnPode.disabled = true;
        btnNaoPode.disabled = true;

        if (isCorrect) {
            score++;
            gameScore.textContent = `⭐ Estrelas: ${score}`;
            feedbackBox.className = 'feedback-box correct';
            feedbackText.innerHTML = `<strong>🎉 Muito bem!</strong> ${current.explanation}`;
        } else {
            feedbackBox.className = 'feedback-box wrong';
            feedbackText.innerHTML = `<strong>💡 Quase lá!</strong> ${current.explanation}`;
        }
        feedbackBox.style.display = 'block';
    };

    window.nextQuestion = function() {
        currentIdx++;
        if (currentIdx < questions.length) {
            renderQuestion();
        } else {
            questionArea.style.display = 'none';
            victoryArea.style.display = 'block';
            document.getElementById('victoryMessage').textContent = 
                `Vocês conquistaram ${score} de ${questions.length} estrelas na Missão Segurança Digital!`;
        }
    };

    window.restartGame = function() {
        currentIdx = 0;
        score = 0;
        gameScore.textContent = `⭐ Estrelas: 0`;
        victoryArea.style.display = 'none';
        questionArea.style.display = 'block';
        renderQuestion();
    };

    renderQuestion();
});
