# 🎲 Sistema de Sortear Números

[Acessar demonstração Online](https://kauanterrao.github.io/Desafio-JavaScript---Sorteador-de-Numeros/)

---

### Este projeto é uma página HTML com JavaScript que simula o sorteio de números aleatórios dentro de um período informado pelo usuário. Ele permite definir o início e o fim do intervalo com números inteiros. Caso haja erro nos dados, o programa não será executado e exibirá uma mensagem dinâmica na página.


---

## 🧩 Funcionalidades implementadas

- ✅ **Coleta de dados** pelo usuário (valor inicial e valor final)  
- ✅ **Entrada de quantidade** (quantidade de números a serem sorteados)  
- ✅ **Validação dos dados** (não aceita valores vazios, negativos ou não numéricos)  
- ✅ **Atualização dinâmica** dos números sorteados na página  
- ✅ **Alertas automáticos** em caso de erro na execução do sorteio  

---

## 🧠 Lógica do Código


### 🌟 A função principal `sortear()` realiza as seguintes etapas:

- Coleta os dados dos campos: Quantidade de números, Do número e Até o número  
- Executa a função auxiliar `validarDados()`, que roda uma bateria de testes; se retornar `true`, o sorteio é iniciado  
- Realiza o sorteio usando `for()`, com `do while()` e `includes()` para impedir números repetidos  
- Habilita o botão Reiniciar para uso do usuário  

### 👥 A função auxiliar `validarDados()` realiza as seguintes etapas:

- Executa `validarValoresEhNaN()`, que retorna `true` se não houver valores `NaN` (não numéricos)  
- Executa `validarCamposVazios()`, que retorna `true` se não houver campos vazios  
- Executa `validarValorInteiroDosCampos()`, que retorna `true` se os valores forem inteiros  
- Executa `validarInversaoDosValores()`, que retorna `true` se os valores estiverem em ordem crescente  
- Executa `validarQuantidadeXIntervaloDeSorteio()`, que retorna `true` se o intervalo for suficiente para a quantidade solicitada  

### 📥 Fluxo de dados

Todas as funções abaixo operam sobre os seguintes campos:
- `quantidade`
- `de`
- `ate`

### A função auxiliar `validarValoresEhNaN()` realiza as seguintes etapas:

- Verifica se os campos possuem valores `NaN` usando `isNaN()`  
- Se houver `NaN`, retorna `false`, exibe uma mensagem solicitando novo valor e limpa o campo  
- Caso contrário, retorna `true`  

### A função auxiliar `validarCamposVazios()` realiza as seguintes etapas:

- Verifica se os campos estão vazios usando `...value == ""`  
- Se algum campo estiver vazio, retorna `false`, exibe uma mensagem solicitando novo valor e limpa o campo  
- Caso contrário, retorna `true`  

### A função auxiliar `validarValorInteiroDosCampos()` realiza as seguintes etapas:

- Verifica se os campos possuem valores negativos ou decimais usando `valor < 1` com `!Number.isInteger(valor)`  
- Se algum valor for negativo ou decimal, retorna `false`, exibe uma mensagem solicitando novo valor e limpa o campo  
- Caso contrário, retorna `true`  

### A função auxiliar `validarInversaoDosValores()` realiza as seguintes etapas:

- Verifica se os campos "De" e "Até" estão em ordem decrescente com `if (valorDoCampoAte < valorDoCampoDe)`  
- Se estiverem em ordem decrescente, retorna `false`, exibe uma mensagem solicitando novo valor e limpa o campo  
- Caso contrário, retorna `true`  

### A função auxiliar `validarQuantidadeXIntervaloDeSorteio()` realiza as seguintes etapas:

- Coleta os valores dos campos  
- Calcula o delta entre "De" e "Até" com a fórmula `(valorDoCampoAte - valorDoCampoDe) + 1`  
- Verifica se `delta >= 1` e exibe uma mensagem dinâmica via ternário  
- Compara `valorQuantidade > delta`; se verdadeiro, retorna `false`, exibe uma mensagem solicitando novo valor e limpa o campo  
- Caso contrário, retorna `true` 

---

## 🛠️ Tecnologias Utilizadas

- 📄 **HTML**
- 🟨 **JavaScript (puro)**
- 🧱 **VS Code**
- 🎨 **CSS**

---

## 📦 Como Usar

- Abra o arquivo `index.html` no navegador  
- Informe a quantidade de números a serem sorteados  
- Defina o número inicial e final, e clique em **Sortear**  
- Clique em **Reiniciar** para limpar os campos  

---

## 📸 Exemplos de Execução

![Página inicial](assets/prints/sorteador-numeros--pagina-inicial.png)
*Tela inicial do programa.*

![Sorteio dos números](assets/prints/sorteador-numeros--sorteio-de-numeros.png)
*Tela após o sorteio dos números.*

![Validação NaN: 1](assets/prints/sorteador-numeros--teste-de-NaN-1.png)
*Validação: Se houver valor `NaN` no campo Quantidade de Números.*

![Validação NaN: 2](assets/prints/sorteador-numeros--teste-de-NaN-2.png)
*Validação: Se houver valor `NaN` no campo Do Número.*

![Validação NaN: 3](assets/prints/sorteador-numeros--teste-de-NaN-3.png)
*Validação: Se houver valor `NaN` no campo Até o Número.*

![Validação campos vazios](assets/prints/sorteador-numeros--teste-de-vazios.png)
*Validação: Se houver campos vazios.*

![Validação valores inconsistentes: 1](assets/prints/sorteador-numeros--teste-de-valores-incorretos-1.png)
*Validação: Se houver valor decimal negativo nos campos.*

![Validação valores inconsistentes: 2](assets/prints/sorteador-numeros--teste-de-valores-incorretos-2.png)
*Validação: Se houver valor negativo nos campos.*

![Validação valores inconsistentes: 3](assets/prints/sorteador-numeros--teste-de-valores-incorretos-3.png)
*Validação: Se houver valor 0 nos campos.*

![Validação intervalo invertido](assets/prints/sorteador-numeros--teste-inversao-de-valores.png)
*Validação: Se valor Do Número for maior do que Até o Número.*

![Validação quantidade superior ao intervalo](assets/prints/sorteador-numeros--teste-quantidade-maior-que-as-possibilidades.png)
*Validação: Quantidade maior que o intervalo de números disponíveis*

---

## ✏️ Autor

**Kauan da S. Terrão**  
[Meu GitHub](https://github.com/KauanTerrao)
