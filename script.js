
chat_area.style.display = "none";

const usuarios = [

    {
        login: "mimmarcelo",
        senha: "Teste123"
    },

    {
        login: "Erika",
        senha: "123"
    },

    {
        login: "Milena",
        senha: "456"
    },

    {
        login: "Junior",
        senha: "789"
    },

    {
        login: "Ana",
        senha: "111"
    }

];

const chats = {

   Helissa: [
        "Helissa: Oi",
        "Você: Tudo bem?",
        "Helissa: Vamos fazer o trabalho?"
    ],

    Tamyres: [
        "Tamyres: Já terminou?",
        "Você: Ainda não"
    ]

};

let chatAtual = "";

id_entrar.onclick = (e) => {

    e.preventDefault();
    const login = id_login.value;
    const senha = id_senha.value;
    const usuarioEncontrado = usuarios.find((usuario) => {

        return usuario.login == login &&
               usuario.senha == senha;

    });

    if(usuarioEncontrado){

        id_msg_login.innerText = "";
        login_area.style.display = "none";
        chat_area.style.display = "flex";

    }

    else{

        id_msg_login.innerText =
        "Usuário ou senha inválidos";

    }

};

function abrirChat(nome){

    chatAtual = nome;
    nome_chat.innerText =
    "Chat com " + nome;
    mensagens.innerHTML = "";
    chats[nome].forEach((msg) => {
        mensagens.innerHTML +=
        `<div class="msg">${msg}</div>`;

    });

}

id_enviar.onclick = (e) => {

    e.preventDefault();
    const texto = id_texto.value;
    if(texto == ""){
        return;
    }
    if(chatAtual == ""){
        alert("Abra um chat");
        return;
    }

    chats[chatAtual].push(
        "Você: " + texto
    );

    mensagens.innerHTML +=

    `<div class="msg">
        Você: ${texto}
    </div>`;

    id_texto.value = "";

};