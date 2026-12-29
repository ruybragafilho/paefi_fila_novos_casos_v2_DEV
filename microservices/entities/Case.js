"use strict";



/**
 * Classe Case
 * 
 * Representa um caso do sistema. Cada case tem 
 *   . identificador
 *   . nome
 *   . cpf
 *   . pontuacao
 *   . status (1 == ativo / 0 == inativo)
 */
class Case {

    // Construtor
    constructor( id, nome, cpf, pontuacao, status ) {

        this._id         =  id;
        this._nome       =  nome;
        this._cpf        =  cpf;
        this._pontuacao  =  pontuacao;
        this._status     =  status;
    }    

    // Método que retorna um objeto contendo
    // seu id, name, cpf, pontuação e status
    getCase() {
        return {
            id:          this._id,
            nome:        this._nome,
            cpf:         this._cpf,
            pontuacao:   this._pontuacao,
            status:      this._status
        };
    }

    get id() {
        return this._id;
    }

    get nome() {
        return this._nome;
    }

    get cpf() {
        return this._cpf;
    }

    get pontuacao() {
        return this._pontuacao;
    }

    get status() {
        return this._status;
    }

} // Fim da classe Case



/**
 * Classe Case table
 * 
 * Representa a tabela de Cases do sistema. A tabela tem as colunas
 *   . id         =  0
 *   . nome       =  1
 *   . cpf        =  2
 *   . pontuacao  =  3
 *   . status     =  4
 */
class CaseTable {

    // Construtor
    constructor() {
      this._PLANILHA_CASES  =  SpreadsheetApp.openById(UserTable.ID_PLANILHA_CASES);
      this._TABELA_CASES    =  this._PLANILHA_CASES.getSheetByName('CASES');
      this._BUFFER_CASES    =  this._TABELA_CASES.getDataRange().getDisplayValues().splice(1);
    }    


    getCases() {

      let cases = this._BUFFER_CASES.map( c => {
        return {
            id:         c[CaseTable.USER_ID],
            nome:       c[CaseTable.USER_NOME],
            cpf:        c[CaseTable.USER_CPF],
            pontuacao:  c[CaseTable.USER_PONTUACAO],
            status:     c[CaseTable.USER_STATUS]
        };
      });

      return cases;

    }

} // Fim da classe UserTable

// Atributos estáticos da classe CaseAttributeTable
CaseTable.USER_ID          =  0;
CaseTable.USER_NOME        =  1;
CaseTable.USER_CPF         =  2;
CaseTable.USER_PONTUACAO   =  3;
CaseTable.USER_STATUS      =  4;

CaseTable.ID_PLANILHA_CASES = PropertiesService.getScriptProperties().getProperty('ID_PLANILHA_CASES');



function teste_CaseTable() {

    let userTable = new UserTable();

    let user = userTable.searchUser( 2 );

    console.log( user );
}
