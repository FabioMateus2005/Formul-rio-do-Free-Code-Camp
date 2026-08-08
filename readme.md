# 📋 Formulário de Pesquisa | Treinando HTML e CSS

Olá, Mateus! 👋 Este repositório contém o seu projeto de **Formulário de Pesquisa**, um excelente exercício prático para fixar os conceitos fundamentais de desenvolvimento web com HTML5, CSS3 e JavaScript (alinhado com os desafios clássicos do *freeCodeCamp*).

Este arquivo serve como uma documentação personalizada para explicar a estrutura, as estilizações aplicadas, a interatividade com JavaScript e destacar os pontos fortes da sua implementação!

---

## 🎯 Objetivo do Exercício

O objetivo deste projeto foi construir um formulário interativo, responsivo e semanticamente correto que coleta dados de preferência e opinião de usuários sobre um determinado curso ou plataforma, aplicando técnicas avançadas de estilização moderna em CSS e validação customizada com JavaScript.

---

## 🏗️ Estrutura do HTML (`index.html`)

O seu arquivo HTML foi estruturado de forma semântica e organizada. Abaixo estão os principais destaques da sua implementação:

1. **Semântica e Acessibilidade:**
   - O uso de `<label>` associados diretamente aos seus respectivos `<input>` por meio do atributo `for` e do `id` correspondente. Isso é uma excelente prática de acessibilidade (ajuda leitores de tela e melhora a área de clique).
   - O uso da tag `<form>` envolvendo todos os campos, o que garante a coesão dos dados que serão enviados.

2. **Validações Nativas do HTML5:**
   - **`required`:** Garante que o usuário não envie o formulário em branco (aplicado no Nome, Email, Idade e Seleção de Função).
   - **`type="email"`:** Validação automática do formato de e-mail antes do envio.
   - **`type="number"` com `min="10"` e `max="99"`:** Restringe a entrada numérica da idade para um intervalo seguro e lógico de forma nativa.

3. **Diversidade de Elementos de Formulário:**
   - `<select>` e `<option>` para seleção de lista suspensa.
   - `<input type="radio">` para escolhas de opção única (sim/não).
   - `<input type="checkbox">` para múltipla escolha.
   - `<textarea>` para comentários e textos longos.

4. **Feedback de Envio e Integração com JavaScript:**
   - Elemento `<p id="success-message">` com `hidden`, `role="status"` e `aria-live="polite"` para exibir uma mensagem acessível após o envio bem-sucedido.
   - Inclusão do arquivo `script.js` ao final do `<body>` para controlar a validação e o feedback visual sem recarregar a página.

---

## 🎨 Estilização e Design em CSS (`styles.css`)

Seu arquivo de estilização demonstra um excelente domínio de propriedades modernas e boas práticas visuais. Aqui estão os pontos mais marcantes do seu CSS:

### 1. Reset Global (`*`)
```css
* {
  box-sizing: border-box;
}
```
Isso garante que o `padding` e a `border` de qualquer elemento sejam incluídos na largura e altura totais do elemento, evitando problemas comuns de layout e quebras de design.

### 2. Efeito de Gradiente e Paleta de Cores Moderna
```css
background: linear-gradient(135deg, #1b1b32 0%, #3a3a5c 100%);
```
A escolha de um gradiente linear usando tons de azul-escuro e roxo cria uma atmosfera moderna, elegante e confortável para os olhos, muito parecida com temas escuros (*dark mode*) profissionais.

### 3. Glassmorphism & Sombra no Card do Formulário
```css
#survey-form {
  background-color: rgba(27, 27, 50, 0.85);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}
```
- O uso de `rgba(...)` com transparência (`0.85`) permite que uma fração do fundo apareça suavemente por trás do formulário.
- A propriedade `box-shadow` adiciona profundidade 3D ao container, fazendo-o parecer flutuar sobre o fundo.

### 4. Uso do Seletor Avançado `:has()` 🚀 (Excelente Destaque!)
```css
#survey-form label:has(input[type="radio"]),
#survey-form label:has(input[type="checkbox"]) {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 400;
  margin-top: 0.5rem;
  cursor: pointer;
}
```
Este é um recurso super moderno no CSS! O seletor `:has()` permite que você estilize a `<label>` dependendo se ela possui um input do tipo `radio` ou `checkbox` dentro dela. Com isso, você aplicou com facilidade o `display: flex`, centralizou os itens com `align-items: center` e deu um espaçamento elegante com `gap: 0.5rem`.

### 5. Estilização de Controles Nativos (`accent-color`)
```css
#survey-form input[type="radio"],
#survey-form input[type="checkbox"] {
  width: auto;
  accent-color: #37af65;
}
```
Usar `accent-color` é a forma moderna e leve de mudar a cor padrão do navegador para botões de rádio e caixas de seleção, combinando-os perfeitamente com o verde do seu botão principal.

### 6. Estados Interativos (`:focus` e `:hover`)
- **Foco nos Inputs:** Ao clicar em um campo de texto, uma borda verde clara (`#37af65`) e um contorno sutil aparecem, dando um feedback visual excelente de onde o usuário está digitando.
- **Transição Suave no Botão:**
  ```css
  transition: background-color 0.2s;
  ```
  Ao passar o mouse sobre o botão "Enviar", ele muda de tom de verde de maneira suave, melhorando a experiência do usuário (*UX*).

### 7. Mensagem de Sucesso Estilizada
```css
#success-message {
  margin-top: 1.5rem;
  padding: 1rem 1.25rem;
  background-color: rgba(55, 175, 101, 0.2);
  border: 1px solid #37af65;
  border-radius: 4px;
  color: #a8e6c1;
  text-align: center;
  font-weight: 500;
}
```
A mensagem de confirmação usa a mesma paleta verde do formulário, com fundo semitransparente e borda destacada. O seletor `#success-message[hidden]` garante que ela fique oculta até o JavaScript exibir o feedback após o envio.

### 8. Responsividade Avançada com `@media` Queries 📱
```css
@media (max-width: 480px) {
  body {
    padding: 1rem 0.75rem;
  }

  #title {
    font-size: 1.5rem;
  }

  #survey-form {
    padding: 1.25rem;
  }

  /* ... demais ajustes de fonte e padding ... */
}
```
Além do `max-width: 640px` no container, o projeto adapta fontes, espaçamentos e paddings em telas muito pequenas (abaixo de 480px). Isso melhora a legibilidade e o conforto de uso em celulares compactos, evitando elementos apertados ou texto grande demais para a viewport.

---

## ⚡ Interatividade com JavaScript (`script.js`)

O arquivo JavaScript complementa as validações nativas do HTML5 com um fluxo de envio controlado pelo navegador, sem recarregar a página.

### 1. Captura do Evento de Submit
```javascript
surveyForm.addEventListener('submit', (event) => {
  event.preventDefault();
  // ...
});
```
O `preventDefault()` impede o comportamento padrão do formulário (recarregar a página), permitindo tratar o envio de forma customizada.

### 2. Validação Customizada
```javascript
if (!surveyForm.checkValidity()) {
  surveyForm.reportValidity();
  return;
}
```
- **`checkValidity()`:** verifica se todos os campos atendem às regras do HTML5 (`required`, `type="email"`, `min`/`max`, etc.).
- **`reportValidity()`:** exibe as mensagens de erro nativas do navegador quando algum campo está inválido.

### 3. Feedback Amigável ao Usuário
Após a validação bem-sucedida, o script:
- Exibe a mensagem de sucesso no elemento `#success-message`.
- Reseta o formulário com `surveyForm.reset()`.
- Rola suavemente até a mensagem com `scrollIntoView({ behavior: 'smooth' })`.

Isso cria uma experiência mais polida: o usuário recebe confirmação clara de que o envio funcionou, sem perder o contexto visual da página.

---

## 🚀 Como Executar o Projeto

Como este projeto utiliza HTML5, CSS3 e JavaScript puro, você pode executá-lo diretamente no seu computador sem necessidade de instalar nenhuma ferramenta adicional:

1. Baixe os arquivos do projeto ou abra a pasta onde eles estão localizados.
2. Certifique-se de que os arquivos `index.html`, `styles.css` e `script.js` estejam na mesma pasta.
3. Dê um duplo clique no arquivo `index.html`.
4. Ele será aberto automaticamente no seu navegador de preferência.

Para testar a validação e a mensagem de sucesso, preencha os campos obrigatórios e clique em **Enviar**. Redimensione a janela do navegador para menos de 480px de largura para ver os ajustes responsivos das media queries.

---

## 📁 Estrutura de Arquivos

```
Formulário do Free Code Camp/
├── index.html    # Estrutura semântica do formulário
├── styles.css    # Estilização, responsividade e mensagem de sucesso
├── script.js     # Validação customizada e feedback de envio
└── readme.md     # Documentação do projeto
```

---

## 💡 Próximos Passos Sugeridos para Prática

Se quiser continuar evoluindo o projeto, aqui vão algumas ideias adicionais:
* **Animações CSS:** Adicionar uma transição suave de opacidade quando a mensagem de sucesso aparecer.
* **Validação em Tempo Real:** Exibir erros personalizados abaixo de cada campo enquanto o usuário digita, usando eventos como `input` ou `blur`.
* **Envio Real de Dados:** Integrar o formulário com um serviço externo (como Formspree ou uma API) para enviar os dados a um servidor.

---


