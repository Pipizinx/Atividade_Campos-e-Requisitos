const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

/* --- ATIVIDADE --- */

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const idade = document.getElementById("idade");
const cpf = document.getElementById("cpf");
const senha = document.getElementById("senha");
const confirmarSenha = document.getElementById("senhaConfirmar");
const msgError = document.getElementsByClassName("msgError")[0];
const formulario = document.getElementById("formulario");

/-- NOME --/;
nome.addEventListener("input", (event) => {
  console.log(event.target.value);
  const regex = /^[a-zA-ZÀ-ÿ\s]+$/;

  console.log(regex.test(event.target.value));

  if (event.target.value.length < 3) {
    console.log("O nome precisa ser maior que 3 caracteres!");
  }

  if (!regex.test(event.target.value)) {
    console.log("Nome inválido!");
  }
});

const checkNome = () => {
  const nomeRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

  return nomeRegex.test(nome.value) && nome.value.length > 3;
};

/ -- EMAIL --/;
email.addEventListener("input", (event) => {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  console.log(regexEmail.test(event.target.value));

  // if (!regexEmail.test(event.target.value)) {
  //   console.log("E-mail inválido!");
  // }
});

const checkEmail = () => {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regexEmail.test(email.value);
};

/ -- IDADE -- /;
idade.addEventListener("input", (event) => {
  let Idade = event.target.value.replace(/\D/g, "");
  Idade = Idade.substring(0, 3);

  console.log(Idade);
});

const checkIdade = () => {
  if (idade.value >= 18) {
    return true;
  } else {
    return false;
  }
};

/ -- CPF --/;
cpf.addEventListener("input", (event) => {
  let valorCPF = event.target.value;

  valorCPF = valorCPF.replace(/\D/g, "");

  valorCPF = valorCPF.substring(0, 11);

  valorCPF = valorCPF.replace(/(\d{3})(\d)/, "$1.$2");
  valorCPF = valorCPF.replace(/(\d{3})(\d)/, "$1.$2");
  valorCPF = valorCPF.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  event.target.value = valorCPF;
  console.log(event.target.value);
});

const checkCPF = () => {
  if (cpf.value.length !== 14) {
    return false;
  } else {
    return true;
  }
};

/ -- SENHA -- /;
senha.addEventListener("input", (event) => {
  let valorSenha = event.target.value;

  const regexSenha = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/;
  console.log(regexSenha.test(valorSenha));
  console.log(/[A-Z]/.test(valorSenha));
  console.log(/[\d]/.test(valorSenha));
  console.log(/[^A-Za-z0-9]/.test(valorSenha));

  event.target.value = valorSenha;
  console.log(event.target.value);
});

function checkSenha(senha) {
  if (!/[A-Z]/.test(senha)) {
    return "A senha deve ter pelo menos uma letra maiúscula";
  }
  if (!/[\d]/.test(senha)) {
    return "A senha deve ter pelo menos um caractér especial";
  }
  if (!/[^A-Za-z0-9]/.test(senha)) {
    return "A senha deve ter pelo menos um número";
  }
  if (!/[\d{10}]/.test(senha)) {
    return "A senha deve ter no mínimo 10 caracteres";
  }
}

confirmarSenha.addEventListener("input", (event) => {
  if (event.target.value !== senha.value) {
    console.log("Senha incorreta");
  } else {
    console.log("Senha correta");
  }
});

const checkConfirmaSenha = () => {
  if (confirmarSenha.value !== senha.value) {
    return false;
  }

  return true;
};

const createDisplayMsgError = (mensagem) => {
  msgError.textContent = mensagem;

  setTimeout(() => {
    msgError.textContent = "";
  }, 5000);
};

/-- formulario --/;
formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!checkNome()) {
    console.log("Nome inválido!");
    createDisplayMsgError("Nome inválido!");
    msgError.style.color = "red";
    return;
  } else {
    createDisplayMsgError("");
  }

  if (!checkEmail()) {
    console.log("Email inválido!");
    createDisplayMsgError("Email inválido!");
    msgError.style.color = "red";
    return;
  } else {
    createDisplayMsgError("");
  }

  if (!checkSenha()) {
    console.log("Senha inválida!");
    createDisplayMsgError("Senha inválida!");
    msgError.style.color = "red";
    return;
  } else {
    createDisplayMsgError("");
  }

  if (!checkConfirmaSenha()) {
    console.log("Senha não confirmada!");
    createDisplayMsgError("Senha não confirmada!");
    msgError.style.color = "red";
    return;
  } else {
    createDisplayMsgError("");
  }

  if (!checkCPF()) {
    console.log("CPF inválido!");
    createDisplayMsgError("CPF inválido!");
    msgError.style.color = "red";
    return;
  } else {
    createDisplayMsgError("");
  }

  if (!checkIdade()) {
    console.log("Idade inválida!");
    createDisplayMsgError("Idade inválida");
    msgError.style.color = "red";
    return;
  } else {
    createDisplayMsgError("");
  }

  console.log("Formulário enviado");
});
