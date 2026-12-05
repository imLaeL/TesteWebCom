/// <reference types="cypress" />

describe("Teste", () => {
  beforeEach(() => {
    cy.visit("https://ticket-box.s3.eu-central-1.amazonaws.com/index.html");
  });

  it("T01 - Deve acessar a página de tickets", () => {
    const firstName = "John";
    const lastName = "Doe";
    const fullName = `${firstName} ${lastName}`;


    cy.get("#first-name").type(firstName);
    cy.get("#last-name").type(lastName);
    cy.get("#email").type("john.doe@example.com");

    cy.get(".agreement p").should("contain", `I, ${fullName}, wish to buy`);

  });

  it("T02 - Compra de ingresso", () => {
    const firstName = "John";
    const lastName = "Doe";
    const fullName = `${firstName} ${lastName}`;
    const email = "john.doe@example.com"
    const textFull = "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor " +
    "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

    cy.get("#first-name").type(firstName);
    cy.get("#last-name").type(lastName);
    cy.get("#email").type(email);
    cy.get(".agreement p").should("contain", `I, ${fullName}, wish to buy`);
    cy.get("#ticket-quantity").select("2");
    cy.get("#vip").check();
    cy.get("#requests").type(textFull, { delay: 0 });
    cy.get("#agree").check();
    cy.get("#signature").type(fullName);

    cy.get("button[type='submit']").click();
    cy.get(".success").should("have.text", "Ticket(s) successfully ordered.");


    
  });

  it("T03 - Compra de ingressos otimizado", () => {
    cy.fillMandatoryFieldsSubmit();
    cy.get(".success").should("be.visible");
    cy.get(".success").should("have.text", "Ticket(s) successfully ordered.");
  })

})