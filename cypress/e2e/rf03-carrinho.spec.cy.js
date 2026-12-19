/// <reference types="cypress" />
import productDetailPage from "../pages/ProductDetail/ProductDetailPage";
import cartPage from "../pages/Cart/CartPage";

describe("RF03 - Adição de itens ao carrinho de compras", () => {
  // Cypress starts each test with no cookies, so the cart is always empty here.
  beforeEach(() => {
    productDetailPage.visit(1);
  });

  it("CT-RF03-01 - Adicionar um produto ao carrinho", () => {
    productDetailPage.addToCart(1);

    productDetailPage.CartModal.should("be.visible").and("contain", "Added!");
    productDetailPage.viewCart();

    cartPage.Rows.should("have.length", 1);
    cartPage.shouldShowItem("Blue Top", "Rs. 500", "1", "Rs. 500");
  });

  it("CT-RF03-02 - Adicionar quatro unidades do mesmo produto", () => {
    productDetailPage.addToCart(4);
    productDetailPage.viewCart();

    cartPage.Rows.should("have.length", 1);
    cartPage.shouldShowItem("Blue Top", "Rs. 500", "4", "Rs. 2000");
  });
});
