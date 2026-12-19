class ProductsPage {

    constructor() {
        this.searchInput = "#search_product";
        this.searchButton = "#submit_search";
        this.listTitle = ".features_items .title";
        this.productCardSelector = ".productinfo";
        this.productInformation = ".product-information";
    }

    get SearchInput() {
        return cy.get(this.searchInput);
    }
    get SearchButton() {
        return cy.get(this.searchButton);
    }
    get ListTitle() {
        return cy.get(this.listTitle);
    }
    get ProductInformation() {
        return cy.get(this.productInformation);
    }

    productCard(name) {
        return cy.contains(this.productCardSelector, name);
    }

    viewProduct(name) {
        this.productCard(name).parents(".product-image-wrapper").contains("View Product").click();
    }
}

const productsPage = new ProductsPage();
export default productsPage;
