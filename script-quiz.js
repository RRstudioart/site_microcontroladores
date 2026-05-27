function calcularResultado() {
    const form = document.getElementById('quiz-form');
    const dados = new FormData(form);
    
    // Variáveis de contagem de perfil
    let pontosArduino = 0;
    let pontosESP32S3 = 0;
    let pontosESP32P4 = 0;
    let pontosESP32C6 = 0;

    // Resgata os valores marcados
    const p1 = dados.get('p1');
    const p2 = dados.get('p2');
    const p3 = dados.get('p3');
    const p4 = dados.get('p4');
    const p5 = dados.get('p5');

    // Validação básica para garantir que responderam tudo
    if (!p1 || !p2 || !p3 || !p4 || !p5) {
        alert("Por favor, responda todas as perguntas para obter o diagnóstico.");
        return;
    }

    // Lógica de decisão baseada nos pesos das respostas
    if (p1 === 'arduino') pontosArduino += 3;
    if (p1 === 'esp') { pontosESP32S3 += 1; pontosESP32C6 += 1; pontosESP32P4 += 1; }

    if (p2 === 'esp32p4') pontosESP32P4 += 4;
    if (p2 === 'esp32s3') pontosESP32S3 += 3;
    
    if (p3 === 'arduino') pontosArduino += 2;
    
    if (p4 === 'esp32c6') pontosESP32C6 += 4;
    
    if (p5 === 'arduino') pontosArduino += 1;

    // Determina o vencedor
    let resultadoFinal = "";
    let maiorPontuacao = Math.max(pontosArduino, pontosESP32S3, pontosESP32P4, pontosESP32C6);

    if (maiorPontuacao === pontosArduino) {
        resultadoFinal = "Arduino Uno R4. Ideal para iniciantes, projetos escolares sem forte dependência de internet ultrarrápida, e componentes que rodam nativamente em 5V.";
    } else if (maiorPontuacao === pontosESP32P4) {
        resultadoFinal = "ESP32-P4. Indicado para projetos de altíssimo desempenho, uso de telas complexas e interfaces gráficas pesadas (ele não possui Wi-Fi nativo, mas foca em poder bruto de processamento).";
    } else if (maiorPontuacao === pontosESP32C6) {
        resultadoFinal = "ESP32-C6. A melhor escolha se o seu projeto envolve automação residencial de ponta com baixo consumo, usando Wi-Fi 6, Zigbee ou protocolos Thread.";
    } else {
        resultadoFinal = "ESP32-S3 Dev Module. O polivalente perfeito para IA local, reconhecimento de voz, câmeras e conectividade Wi-Fi/Bluetooth padrão.";
    }

    // Exibe o bloco de resultados
    const divResultado = document.getElementById('resultado-quiz');
    const textoResultado = document.getElementById('texto-resultado');
    
    textoResultado.innerText = resultadoFinal;
    divResultado.classList.remove('hidden');
    divResultado.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================================================
// CONTROLE DE ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
// ==========================================================================

const botaoTema = document.getElementById('botao-tema');

// Verifica se há uma preferência de tema salva antes de renderizar a página
if (localStorage.getItem('tema') === 'dark') {
    document.body.classList.add('dark-mode');
    if (botaoTema) botaoTema.innerText = '☀️ Modo Claro';
}

// Adiciona o evento de clique ao botão de alternar tema
if (botaoTema) {
    botaoTema.addEventListener('click', () => {
        // Alterna a classe dark-mode no body
        document.body.classList.toggle('dark-mode');
        
        // Verifica o estado atual para atualizar o texto do botão e salvar no navegador
        if (document.body.classList.contains('dark-mode')) {
            botaoTema.innerText = '☀️ Modo Claro';
            localStorage.setItem('tema', 'dark');
        } else {
            botaoTema.innerText = '🌙 Modo Escuro';
            localStorage.setItem('tema', 'light');
        }
    });
}