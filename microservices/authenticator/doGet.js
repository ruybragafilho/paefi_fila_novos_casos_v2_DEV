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


function doGet(e) {


  try {


    // Verifica se há conteúdo no corpo da requisição
    if( !e || !e.parameter ) {
      return responderJson( { status: "erro", 
                              mensagem: "Corpo da requisição vazio." 
      });
    }

    // Lê os parâmetros enviados para o GET
    const controllerToken = e.parameter.apitoken;
    const nomeRecurso =  e.parameter.nomeRecurso;
    const userID =  e.parameter.userID;

    // Realiza a autenticação do controller e em seguida o retorna
    // a mensagem apropriada
    if( ApiAuthentication.authenticateController( controllerToken ) ) {

      let userTable = new UserTable();
      let user = userTable.searchUser( userID );      

      // Fluxo feliz - Responde a requisição    
      return responderJson({
        status: "success",
        mensagem: "Authenticator GET Ok" ,      
        nomeRecurso: nomeRecurso,
        recurso: user.name
      });

    } else {
     
      // Erro - Controller TOKEN inválido
      return responderJson({
        status: "error",
        mensagem: "Authenticator GET Error - API Authentication Fail!" ,      
        nomeRecurso: nomeRecurso,
        recurso: ""
      });      

    } // Fim do if-else


  } catch (error) {

    return responderJson( { status: "erro", 
                            mensagem: "Erro ao processar requisição: " + error.message } );

  } // Fim do try-catch


} // Fim da função doGet






