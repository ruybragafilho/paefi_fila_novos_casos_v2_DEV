"use strict";



/**
 * Classe User
 * 
 * Representa um user do sistema. Cada user tem 
 *   . identificador
 *   . nome
 *   . status (1 == ativo / 0 == inativo)
 */
class User {

    // Construtor
    constructor( id, name, status ) {
        this._id      =  id;
        this._name    =  name;
        this._status  =  status;
    }    

    // Método que retorna um objeto contendo
    // seu id, name e status
    getUser() {
        return {
            id:     this._id,
            name:   this._name,
            status: this._status
        };
    }

    get id() {
        return this._id;
    }

    get name() {
        return this._name;
    }

    get status() {
        return this._status;
    }

} // Fim da classe User



/**
 * Classe User table
 * 
 * Representa a tabela de users do sistema. A tabela tem as colunas
 *   . id = 0
 *   . nome = 1
 *   . status = 2
 */
class UserTable {

    // Construtor
    constructor() {
      this._PLANILHA_USERS  =  SpreadsheetApp.openById(UserTable.ID_PLANILHA_USERS);
      this._TABELA_USERS    =  this._PLANILHA_USERS.getSheetByName('USERS');
      this._BUFFER_USERS    =  this._TABELA_USERS.getDataRange().getDisplayValues().splice(1);
    }    

    // Método que pesquisa um usuario na tabela
    searchUser( idUser ) {

        let id = parseInt(idUser) - 1;
        let user_line = this._BUFFER_USERS[ id ];

        let user = new User( 
          user_line[UserTable.USER_ID],
          user_line[UserTable.USER_NAME],
          user_line[UserTable.USER_STATUS]
        );

        return user.getUser();

    } // Fim do método searchUser


    // Método que pesquisa um usuario na tabela
    addUser( userName ) {

        let newid = this._BUFFER_USERS.length + 1;
        let newStatus = 1;

        let newUser = [newid, userName.trim().toUpperCase(), newStatus];

        try {

            this._TABELA_USERS.appendRow( newUser );
            return true;            

        } catch( error ) {

            return false;
        }    

    } // Fim do método addUser


} // Fim da classe UserTable

// Atributos estáticos da classe CaseAttributeTable
UserTable.USER_ID      =  0;
UserTable.USER_NAME    =  1;
UserTable.USER_STATUS  =  2;

UserTable.ID_PLANILHA_USERS = PropertiesService.getScriptProperties().getProperty('ID_PLANILHA_USERS');



function teste_UserTable() {

    let userTable = new UserTable();

    let user = userTable.searchUser( 2 );

    console.log( user );
}
