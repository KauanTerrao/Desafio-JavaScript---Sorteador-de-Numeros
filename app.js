/** Descrição da função:
 * 
 * Realiza o sorteio de números únicos dentro de um intervalo definido pelo usuário.
 * 
 * Coleta os valores dos campos de entrada, valida os dados e gera a quantidade especificada de números aleatórios distintos.
 * 
 * Retorna os números sorteados na interface do usuário.
 * 
 * @param | Não se aplica.
 * @returns | Não há retorno.
 */
function sortear() {
    var statusPodeSeguir = validarDados();

    if (statusPodeSeguir) {
        const quantidade = parseInt(document.getElementById('quantidade').value);
        const de = parseInt(document.getElementById('de').value);
        const ate = parseInt(document.getElementById('ate').value);
        const sorteados = [];
        let numero;
        
        for(let i = 0; i < quantidade; i++) {
            do {
                numero = obterNumeroAleatorio(de, ate);
            } while(sorteados.includes(numero));
            
            sorteados.push(numero);
        }

        const resultado = document.getElementById('resultado');
        mensagemDinamica = (quantidade === 1) ? "Número sorteado" : "Números sorteados";
        resultado.innerHTML = `<p class="texto__paragrafo">${mensagemDinamica}: ${sorteados.join(" - ")}</p>`;
        alterarStatusBotao();
    }
}

/** Descrição da função:
 * 
 * Gera um número inteiro pseudo-aleatório dentro de um intervalo definido.
 *
 * @param int
 * 
 * min — Valor mínimo do intervalo (inclusive). Ex: 1, 2, 3...
 * 
 * max — Valor máximo do intervalo (inclusive). Deve ser igual ou maior que "min".
 *
 * @returns Um número inteiro entre "min" e "max", incluindo ambos os extremos.
 */
function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Descrição da função:
 * 
 * A função irá alternar a classe de estilos do CSS que está presente no botão "Reiniciar" e se é habilitado ou desabilitado,
 * 
 * Sendo elas as classes: 'container__botao-desabilitado' e 'container__botao'.
 *
 * @param | Não se aplica.
 * @returns | Não há retorno.
 */
function alterarStatusBotao() {
    const botao = document.getElementById('btn-reiniciar');
    const desabilitado = botao.classList.contains('container__botao-desabilitado');

    botao.classList.toggle('container__botao-desabilitado');
    botao.classList.toggle('container__botao');
    botao.disabled = !desabilitado;
}

/** Descrição da função:
 * 
 * A função irá limpar os campos 'quantidade', 'de' e 'ate', além de redefinir o conteúdo da área de resultado.
 * 
 * Também altera o status do botão de sorteio para o estado inicial.
 *
 * @param | Não se aplica.
 * @returns Não há retorno.
 */
function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<p class="texto__paragrafo">Números sorteados:  nenhum até agora</p>';
    alterarStatusBotao();
}

/** Descrição da função:
 * 
 * A função irá validar os dados inseridos nos campos antes de iniciar o sorteio.
 * 
 * Ela verifica se os campos estão preenchidos, se os valores são válidos, se há inversão nos limites e se a quantidade é compatível com o intervalo.
 *
 * @param | Não se aplica.
 * @returns true ou false.
 */
function validarDados() {
    return  validarValoresEhNaN() &&
            validarCamposVazios() &&
            validarValorInteiroDosCampos() &&
            validarInversaoDosValores() &&
            validarQuantidadeXIntervaloDeSorteio();
}

/** Descrição da função:
 * 
 * A função irá validar se todos os valores 'quantidade', 'de' e 'ate' foram informados,
 * 
 * Se algum valor não foi informado ele para o sorteio e informa um aviso na tela.
 *
 * @param | Não se aplica.
 * @returns true ou false.
 */
function validarCamposVazios() {
    // Atribui os status dos campos:
    // Verifica se cada campo está vazio, se sim retorna 'true' senão 'false'.
    let statusQuantidadeVazia = document.getElementById('quantidade').value == '';
    let statusCampoDeVazia = document.getElementById('de').value == '';
    let statusCampoAteVazia = document.getElementById('ate').value == '';

    if (statusQuantidadeVazia) {
        document.getElementById('resultado').innerHTML = '<p class="texto__paragrafo">Atenção: Campo em branco, favor informar a quantidade</p>';
        return false;
    }
    if (statusCampoDeVazia) {
        document.getElementById('resultado').innerHTML = '<p class="texto__paragrafo">Atenção: Campo em branco, favor informar o valor inicial</p>';
        return false;
    }
    if (statusCampoAteVazia) {
        document.getElementById('resultado').innerHTML = '<p class="texto__paragrafo">Atenção: Campo em branco, favor informar o valor final</p>';
        return false;
    }

    return true;
}

/** Descrição da função:
 * 
 * A função irá verificar se os valores dos campos 'quantidade', 'de' e 'ate' são inteiros positivos.
 * 
 * Caso algum valor seja 0 ou negativo, exibe um alerta e limpa o campo correspondente.
 *
 * @param | Não se aplica.
 * @returns true ou false.
 */
function validarValorInteiroDosCampos() {
    // Atribui os status dos campos:
    // Verifica se cada campo está com valores incompativeis com o sorteio como 0 e negativos, se sim retorna 'true' senão 'false'.
    let valorQuantidade = Number(document.getElementById('quantidade').value);
    let valorDe = Number(document.getElementById('de').value);
    let valorAte = Number(document.getElementById('ate').value);

    if (valorQuantidade < 1 || !Number.isInteger(valorQuantidade)) {
        document.getElementById('resultado').innerHTML = '<p class="aviso">"Quantidade de números" é inválido, favor inserir novamente um número inteiro e POSITIVO.</p>';
        document.getElementById('quantidade').value = '';
        return false;
    }
    if (valorDe < 1 || !Number.isInteger(valorDe)) {
        document.getElementById('resultado').innerHTML = '<p class="aviso">"Do número" é inválido, favor inserir novamente um número inteiro e POSITIVO.</p>';
        document.getElementById('de').value = '';
        return false;
    }
    if (valorAte < 1 || !Number.isInteger(valorAte)) {
        document.getElementById('resultado').innerHTML = '<p class="aviso">"Até o número" é inválido, favor inserir novamente um número inteiro e POSITIVO.</p>';
        document.getElementById('ate').value = '';
        return false;
    }

    return true;
}

/** Descrição da função:
 * 
 * A função irá verificar se o valor do campo 'até' é maior ou igual ao valor do campo 'de'.
 * 
 * Caso contrário, exibe um alerta e limpa o campo 'até'.
 *
 * @param | Não se aplica.
 * @returns true ou false.
 */
function validarInversaoDosValores() {
    let valorDoCampoDe  = parseInt(document.getElementById('de').value);
    let valorDoCampoAte = parseInt(document.getElementById('ate').value);
    
    if (valorDoCampoAte < valorDoCampoDe) {
        document.getElementById('resultado').innerHTML = `<p class="aviso">"Até o número" não pode ser menor que o campo "Do número". Por favor insira um valor maior do que ${valorDoCampoDe}.</p>`;
        document.getElementById('ate').value = "";
        return false;
    }
    
    return true;
}

/** Descrição da função:
 * 
 * A função irá verificar se a quantidade de números a serem sorteados é compatível com o delta definido entre os campos 'de' e 'até'.
 * 
 * O delta representa o tamanho do intervalo fechado entre os dois valores, calculado como (até - de) + 1,
 * 
 * garantindo que ambos os extremos sejam incluídos no sorteio.
 * 
 * Exemplo: de = 5, até = 10 → delta = 6 (valores: 5, 6, 7, 8, 9, 10)
 * 
 * Caso a quantidade seja maior que o delta, exibe um alerta com instruções para correção.
 *
 * @param | Não se aplica.
 * @returns true ou false.
 */
function validarQuantidadeXIntervaloDeSorteio() {
    // Coleta os valores dos campos
    let valorQuantidade = parseInt(document.getElementById('quantidade').value);
    let valorDoCampoDe  = parseInt(document.getElementById('de').value);
    let valorDoCampoAte = parseInt(document.getElementById('ate').value);
    // Calcula o delta do intervalo
    let delta = (valorDoCampoAte - valorDoCampoDe) + 1;
    // Define a mensagem dinamica conforme o valor do delta
    let mensagemDinamica = (delta === 1) ? "igual á" : "igual ou menor á";

    if (valorQuantidade > delta) {
        document.getElementById('resultado').innerHTML = `<p class="aviso" role="alert">Quantidade de números indisponivel para sorteio.<br>
        Informar a quantidade ${mensagemDinamica} ${delta},<br>
        ou informar um valor final maior.</p>`;
        return false;
    }

    return true;
}

/** Descrição da função:
 * 
 * A função `validarValoresEhNaN` verifica se os valores inseridos nos campos 'quantidade', 'de' e 'ate'
 * são válidos numericamente, ou seja, se não resultam em `NaN` (Not a Number).
 * 
 * Caso algum dos campos contenha um valor inválido (como texto, símbolo ou esteja vazio),
 * a função exibe uma mensagem de alerta, limpa o campo correspondente e interrompe o fluxo retornando `false`.
 * 
 * Essa verificação é útil para garantir que os dados usados no sorteio sejam numéricos e seguros para processamento.
 * 
 * @param | Não se aplica.
 * @returns {boolean} Retorna `true` se todos os campos forem válidos numericamente, ou `false` se algum for `NaN`.
 */
function validarValoresEhNaN() {
    let valorQuantidadeEhValido = !isNaN(document.getElementById('quantidade').value);
    let valorDeEhValido = !isNaN(document.getElementById('de').value);
    let valorAteEhValido = !isNaN(document.getElementById('ate').value);

    if (!valorQuantidadeEhValido) {
        document.getElementById('resultado').innerHTML = `<p class="aviso" role="alert">Quantidade é inválida, favor insira valor válido.</p>`;
        document.getElementById('quantidade').value = '';
        return false;
    } 

    if (!valorDeEhValido) {
        document.getElementById('resultado').innerHTML = `<p class="aviso" role="alert">Do número é inválida, favor insira valor válido.</p>`;
        alert('O valor do campo "de" é inválida, favor insira novamente outro valor.');
        document.getElementById('de').value = '';
        return false;
    }

    if (!valorAteEhValido) {
        alert('O valor do campo "até" é inválida, favor insira novamente outro valor.');
        document.getElementById('ate').value = '';
        return false;
    }

    return true;
}
