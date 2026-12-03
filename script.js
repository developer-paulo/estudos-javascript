const form = document.getElementById('form-nacionalidade');
const inputPais = document.getElementById('input-pais');
const divResultado = document.getElementById('resultado');

// Normaliza o texto removendo espaços extras, acentos e deixando tudo minúsculo
function normalizarTexto(texto) {
    return texto
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

// Formata o nome do país para exibição (Ex: "estados unidos" -> "Estados Unidos")
function formatarNomeExibicao(texto) {
    return texto
        .trim()// Remove espaços extras
        .toLowerCase()/// Deixa tudo minúsculo
        .replace(/\b\w/g, (letra) => letra.toUpperCase());// Capitaliza a primeira letra de cada palavra
}

// Exibe o resultado na tela aplicando a classe visual correta
function exibirMensagem(mensagem, tipo) {
    divResultado.innerHTML = mensagem;
    divResultado.className = `resultado ${tipo}`;// Aplica a classe "brasileiro" ou "estrangeiro" para estilização
}

// Função principal acionada ao enviar o formulário
function verificarNacionalidade(evento) {
    evento.preventDefault(); // Evita o recarregamento da página

    const valorDigitado = inputPais.value;
    const paisNormalizado = normalizarTexto(valorDigitado);

    if (!paisNormalizado) return;// Se o campo estiver vazio, não faz nada

    const paisFormatado = formatarNomeExibicao(valorDigitado);

    // Aceita "brasil" ou "brazil"
    if (paisNormalizado === 'brasil' || paisNormalizado === 'brazil') {// Verifica se o país é Brasil (em português ou inglês)
        exibirMensagem(
            `Vivendo no <strong>${paisFormatado}</strong>, você é <strong>Brasileiro(a)</strong>! 🇧🇷`,
            'brasileiro'
        );
    } else {
        exibirMensagem(
            `Nascido em <strong>${paisFormatado}</strong>, você é <strong>Estrangeiro(a)</strong>! 🌍`,
            'estrangeiro'
        );
    }

    inputPais.value = '';// Limpa o campo de entrada após a verificação
    inputPais.focus();// Mantém o foco no campo de entrada para facilitar novas entradas
}

// Escuta o evento de envio do formulário (funciona tanto clicando no botão quanto apertando Enter)
form.addEventListener('submit', verificarNacionalidade);
