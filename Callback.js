function enviarEmail(corpo,para,callback){
    setTimeout(() => {
        
        //.......Lógica

        var deuErro = false;

        if(!deuErro){
            callback("O envio do e-mail falhou!");
        }else{
            callback();
        }
    },8000);
}

console.log("Inicio do envio de e-mail!");
enviarEmail("Oi, seja bem vindo a aula 144", "RcpEscobar94@gmail.com",(erro) => {
    if(erro == undefined){ //Deu certo!
       console.log("TUDO OK!");
    }else{
        console.log("Ocorreu um erro: " + erro)
    }
});