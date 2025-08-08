function pegarID(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(5)
        },1500)
    })
}

function buscarEmailNoBanco(id){
    return new Promise ((resolve, reject) => {
        setTimeout (() => {
            resolve("RcpEscobar94@gmail.com.")
        },2000);
    })
}

function enviarEmail(corpo, para){
    return new Promise((resolve,reject) => {
        setTimeout(() => {

             var deuErro = false;
             if(!deuErro){
                resolve({time: 6, to: "RcpEscobar94@gmail.com"})
             }else{
                reject("full queue") 
             }
        },4000)
    });
}

pegarID().then((id) => {
    buscarEmailNoBanco(id).then((email) => {

        enviarEmail("Olá, como vai?",email).then(() => {
            console.log("Email enviado, para o usuário com id: " + id)
        }).catch(err => {
            console.log(err);
        }) 
    })    
})