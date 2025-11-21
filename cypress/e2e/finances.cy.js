describe('Transações', () => {

    // Podemos criar Hooks para executar antes ou depois de todos ou cada teste
    // Ex Hooks: Before, after, beforeEach, afterEach
    
    beforeEach (() => {
        cy.visit("https://devfinance-agilizei.netlify.app/#")
    })
    
    it('Cadastrar uma entrada',() => {
       
        criarTransacao("Freela", 250) // chamando a função do fim do arquivo
        //criarTransacao("Freela 2", 15.20)

        // asserções:
        cy.get("tbody tr td.description").should("have.text", "Freela")
        //cy.get("tbody tr td.description").should("have.text", "Freela 2")
    });

    it('Cadastrar uma saída', () => {

        criarTransacao("Cinema", -45)

        cy.get("tbody tr td.description").should("have.text", "Cinema")

    });

    it('Excluir transação', () => {
        criarTransacao("Freela", 100)
        criarTransacao("Teste", 4500)
        
        //duas formas de buscar o elemento das colunas:
        // Forma 1:
        //cy.contains(".description", "Freela")
        //  .parent()
        //  .find('img').click()

        // Forma 2:
        cy.contains(".description", "Freela")
           .siblings()
           .children('img').click(0)

        cy.get('tbody tr').should("have.length", 1)

    })
});

function criarTransacao(descricao, valor){
        cy.contains("Nova Transação").click()
        cy.get('#description').type(descricao)
        cy.get('#amount').type(valor)
        cy.get('#date').type("2023-02-15") // yyyy-mm-dd
        cy.contains('button', 'Salvar').click()

}