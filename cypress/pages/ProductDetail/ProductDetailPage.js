class ProductDetailPage {

    constructor() {
        this.quantity = "#quantity";
        this.addToCartButton = "button.cart";
        this.cartModal = "#cartModal";
    }

    get Quantity() {
        return cy.get(this.quantity);
    }
    get AddToCartButton() {
        return cy.get(this.addToCartButton);
    }
    get CartModal() {
        return cy.get(this.cartModal);
    }

    visit(productId) {
        cy.visit(`/product_details/${productId}`);
    }

    addToCart(quantity) {
        this.Quantity.clear().type(quantity);
        this.AddToCartButton.click();
    }

    viewCart() {
        this.CartModal.contains("View Cart").click();
    }
}

const productDetailPage = new ProductDetailPage();
export default productDetailPage;
