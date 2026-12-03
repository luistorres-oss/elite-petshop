// MENSAGEM DE BOAS VINDAS

window.addEventListener("load", function() {
    console.log("Bem-vindo ao site Elite Petshop!");
});

// ANIMAÇÃO DOS ELEMENTOS

const elementos = document.querySelectorAll(
    ".sobre, .servicos, .localizacao, .item"
);

const observador = new IntersectionObserver(function(entradas) {

    entradas.forEach(function(entrada) {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("mostrar");
        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(function(elemento) {
    elemento.classList.add("animacao");
    observador.observe(elemento);
});

// BOTÃO DE VOLTAR AO TOPO

const voltarTopo = document.createElement("button");

voltarTopo.innerHTML = "↑";

voltarTopo.id = "voltarTopo";

document.body.appendChild(voltarTopo);

voltarTopo.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// MOSTRAR BOTÃO QUANDO DESCER A PÁGINA

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        voltarTopo.style.display = "block";
    } else {
        voltarTopo.style.display = "none";
    }

});


// CADASTRO E LOGIN DEMONSTRATIVOS

const formLogin = document.getElementById("formLogin");
const formCadastro = document.getElementById("formCadastro");
const mensagemConta = document.getElementById("mensagemConta");

// LOGIN

formLogin.addEventListener("submit", function(event) {

    event.preventDefault();

    mensagemConta.style.color = "#174d38";

    mensagemConta.textContent =
        "Login demonstrativo! A autenticação ainda não está configurada.";

});

// CADASTRO

formCadastro.addEventListener("submit", function(event) {

    event.preventDefault();

    const campos = formCadastro.querySelectorAll("input");

    const senha = campos[2].value;
    const confirmarSenha = campos[3].value;

    if (senha !== confirmarSenha) {

        mensagemConta.style.color = "red";
        mensagemConta.textContent = "As senhas não são iguais!";

        return;
    }

    mensagemConta.style.color = "#174d38";

    mensagemConta.textContent =
        "Cadastro demonstrativo! O sistema ainda não salva contas.";

});
