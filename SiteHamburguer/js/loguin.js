function procurar(entradaU, entradaS) {
    fetch("../json/usuarios.json").then(response => response.json()).then(data => {
        //alert(JSON.stringify(data));
        const Usuario = data.find((user) => user.usuario === entradaU && user.senha === entradaS);
        //alert(JSON.stringify(Usuario));
        if (Usuario == undefined){
            alert("usuario e senha não cadastrados")
        } else {
            window.location.href = './paginademenu.html';
        }

    })
}

function logar(){
    user = document.querySelector("#usuario").value;
    pass = document.querySelector("#senha").value;

    procurar(user, pass);
}