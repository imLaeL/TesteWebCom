class CheckoutPage {

    constructor() {
        this.deliveryAddress = "#address_delivery";
        this.placeOrderButton = "a[href='/payment']";
    }

    get DeliveryAddress() {
        return cy.get(this.deliveryAddress);
    }
    get PlaceOrderButton() {
        return cy.get(this.placeOrderButton);
    }
}

const checkoutPage = new CheckoutPage();
export default checkoutPage;
