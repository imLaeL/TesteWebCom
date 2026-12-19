class CartPage {

    constructor() {
        this.rows = "#cart_info tbody tr";
        this.price = ".cart_price";
        this.quantity = ".cart_quantity";
        this.total = ".cart_total";
        this.checkoutButton = ".check_out";
    }

    get Rows() {
        return cy.get(this.rows);
    }
    get CheckoutButton() {
        return cy.get(this.checkoutButton);
    }

    row(productName) {
        return cy.contains(this.rows, productName);
    }

    shouldShowItem(productName, price, quantity, total) {
        this.row(productName).within(() => {
            cy.get(this.price).invoke("text").invoke("trim").should("eq", price);
            cy.get(this.quantity).invoke("text").invoke("trim").should("eq", quantity);
            cy.get(this.total).invoke("text").invoke("trim").should("eq", total);
        });
    }
}

const cartPage = new CartPage();
export default cartPage;
