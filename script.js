const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const usuario =
        document.getElementById("usuario").value;

    const senha =
        document.getElementById("senha").value;

    const mensagem =
        document.getElementById("mensagem");

    if(usuario === "ferrari" && senha === "1234"){

        mensagem.innerHTML =
            "Login realizado com sucesso!";

        mensagem.style.color = "lightgreen";

    }else{

        mensagem.innerHTML =
            "Usuário ou senha incorretos!";

        mensagem.style.color = "red";

    }

});

