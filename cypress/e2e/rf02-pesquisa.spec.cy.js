/// <reference types="cypress" />
import productsPage from "../pages/Products/ProductsPage";

describe("RF02 - Pesquisa e visualização de produtos", () => {
  beforeEach(() => {
    cy.visit("/products");
  });

  // The product description is not checked here: the site does not show it.
  // That gap is reported as a defect from the manual execution.
  it("CT-RF02-01 - Pesquisa pelo nome completo do produto", () => {
    productsPage.SearchInput.type("Blue Top");
    productsPage.SearchButton.click();

    productsPage.ListTitle.should("contain", "Searched Products");
    productsPage.productCard("Blue Top").should("contain", "Rs. 500");
  });

  it("CT-RF02-04 - Visualização dos detalhes do produto", () => {
    productsPage.viewProduct("Blue Top");

    cy.location("pathname").should("eq", "/product_details/1");
    productsPage.ProductInformation
      .should("contain", "Blue Top")
      .and("contain", "Rs. 500")
      .and("contain", "Category: Women > Tops")
      .and("contain", "Availability: In Stock")
      .and("contain", "Condition: New")
      .and("contain", "Brand: Polo");
  });
});
