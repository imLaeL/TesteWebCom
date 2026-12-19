class PaymentPage {

    constructor() {
        this.nameOnCard = "[data-qa='name-on-card']";
        this.cardNumber = "[data-qa='card-number']";
        this.cvc = "[data-qa='cvc']";
        this.expiryMonth = "[data-qa='expiry-month']";
        this.expiryYear = "[data-qa='expiry-year']";
        this.payButton = "[data-qa='pay-button']";
        this.orderPlaced = "[data-qa='order-placed']";
    }

    get PayButton() {
        return cy.get(this.payButton);
    }
    get OrderPlaced() {
        return cy.get(this.orderPlaced);
    }

    pay(card) {
        cy.get(this.nameOnCard).type(card.nameOnCard);
        cy.get(this.cardNumber).type(card.number);
        cy.get(this.cvc).type(card.cvc);
        cy.get(this.expiryMonth).type(card.expiryMonth);
        cy.get(this.expiryYear).type(card.expiryYear);
        this.PayButton.click();
    }
}

const paymentPage = new PaymentPage();
export default paymentPage;
