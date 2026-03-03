# React Button Test 🧪⚛️

Este projeto foi desenvolvido como atividade prática em **React**, com foco na criação de um **componente reutilizável** e na implementação de **testes unitários utilizando Jest e Testing Library**.

---

## 📦 Funcionalidade do Componente

O componente criado:

* Exibe um **texto** e um **botão**
* Recebe duas props:

  * `label` → texto exibido
  * `labelColor` → cor do texto
* Ao clicar no botão, executa:

```js
console.log("ACTION_CLICK");
```

---

## 🧩 Tecnologias Utilizadas

* React
* JavaScript
* Jest
* @testing-library/react
* @testing-library/jest-dom
* Git & GitHub

---

## 📁 Estrutura do Projeto

```
react-button-test/
├── public/
│   └── index.html
├── src/
│   ├── ActionButton.jsx
│   ├── index.js
│   └── __tests__/
│       └── ActionButton.test.jsx
├── .gitignore
├── package.json
└── package-lock.json
```

---

## ▶️ Como executar o projeto

### 1️⃣ Instalar as dependências

```bash
npm install
```

### 2️⃣ Rodar a aplicação

```bash
npm start
```

A aplicação estará disponível em:

```
http://localhost:3000
```

---

## 🧪 Executar os testes

Para rodar os testes unitários com Jest:

```bash
npm test
```

Os testes validam:

* Renderização do texto (`label`)
* Aplicação correta da cor (`labelColor`)
* Execução do `console.log("ACTION_CLICK")` ao clicar no botão

---

## ✅ Requisitos atendidos

* [x] Componente React funcional
* [x] Props `label` e `labelColor`
* [x] Ação de clique com `console.log`
* [x] Testes unitários com Jest
* [x] Repositório público no GitHub

---

## 🔗 Repositório

Projeto disponível em:
https://github.com/juanoliveira0020/react-button-test

---

## 👨‍💻 Autor

Juan Silva de Oliveira
