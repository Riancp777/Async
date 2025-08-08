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
                reject("fila cheia!") 
             }
        },4000)
    });
}

function pegarUsuarios(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve([
                {name: "Rian", lang:"JS"},
                {name: "Igor", lang:"Python"},
                {name: "Milena", lang:"C#"}
            ])
        },3000)
    })
}

async function principal(){
    var id = await pegarID();
    var email = await buscarEmailNoBanco(id);
    try{
        await enviarEmail("Olá,como vai?",email);
        console.log("Email enviado com sucesso!");
    }catch(erro){
        console.log(erro);
    }
}

principal();


/*
pegarID().then((id) => {
    buscarEmailNoBanco(id).then((email) => {

        enviarEmail("Olá, como vai?",email).then(() => {
            console.log("Email enviado, para o usuário com id: " + id)
        }).catch(err => {
            console.log(err);
        }) 
    })    
})
*/