"use strict";


/*

Como salvar o Token (Interface do Editor)

  Você pode salvar o token diretamente pelas configurações do projeto, sem precisar rodar nenhum código para isso:

  1) No painel esquerdo do editor do Apps Script, clique no ícone de engrenagem ⚙️ (Configurações do projeto).

  2) Role a página até o final até encontrar a seção Propriedades do script.

  3) Clique em Adicionar propriedade do script.

  4) Defina os campos exatamente assim:

       Propriedade: API_TOKEN
       Valor: Bearer BEARER_TOKEN

  5) Clique em Salvar propriedades do script

*/


function doPost(e) {

  try {

    // Verifica se há conteúdo no corpo da requisição
    if( !e || !e.postData || !e.postData.contents ) {
      return responderJson( { status: "erro", 
                              mensagem: "Corpo da requisição vazio." 
      });
    }


    // Lê e faz o parse do JSON enviado para o POST
    const payload = JSON.parse( e.postData.contents ); 
    const controllerToken = payload.apitoken;   
    const nomeRecurso = payload.nomeRecurso;    
    const newName = payload.newName;

    // Realiza a autenticação do controller e em seguida o retorna
    // a mensagem apropriada
    if( ApiAuthentication.authenticateController( controllerToken ) ) {

      let userTable = new UserTable();
      let status = userTable.addUser( newName );            

      if(status) {

        // Novo Usuário inserido - Responde a requisição com success   
        return responderJson({
          status: "success",
          mensagem: "Authenticator POST Ok" ,      
          nomeRecurso: nomeRecurso
        });

      } else {

        // Novo Usuário NÃO inserido - Responde a requisição com Fail
        return responderJson({
          status: "fail add new user",
          mensagem: "Authenticator POST Ok" ,      
          nomeRecurso: nomeRecurso
        });

      }

    } else {
     
      // Erro - Controller TOKEN inválido
      return responderJson({
        status: "error",
        mensagem: "Authenticator POST Error - API Authentication Fail!" ,      
        nomeRecurso: nomeRecurso
      });      

    } // Fim do if-else
    

  } catch (error) {

    return responderJson({ status: "erro", mensagem: "Erro ao processar requisição: " + error.message });

  }
}





