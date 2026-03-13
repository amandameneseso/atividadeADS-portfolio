// VALIDAÇÃO DO FORMULÁRIO

const form = document.getElementById("formulario");
const resposta = document.getElementById("resposta");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let mensagem = document.getElementById("mensagem").value;

  if (nome === "" || email === "" || mensagem === "") {
    alert("Preencha todos os campos.");
    return;
  }

  let emailValido = /\S+@\S+\.\S+/;

  if (!emailValido.test(email)) {
    alert("Digite um email válido.");
    return;
  }

  alert("Mensagem enviada com sucesso!");

  form.reset();
});

// BOTÃO DE TEMA CLARO / ESCURO

const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
