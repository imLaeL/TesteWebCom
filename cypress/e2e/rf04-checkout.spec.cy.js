/// <reference types="cypress" />
import loginPage from "../pages/Login/LoginPage";
import productDetailPage from "../pages/ProductDetail/ProductDetailPage";
import cartPage from "../pages/Cart/CartPage";
import checkoutPage from "../pages/Checkout/CheckoutPage";
import paymentPage from "../pages/Payment/PaymentPage";

describe("RF04 - Finalização da compra", () => {
  let user;
  let email;

  // Precondition: account "Ana Costa" exists and the user is logged in.
  beforeEach(() => {
    cy.fixture("webcom-user.json").then((data) => {
      user = { ...data, name: "Ana Costa", firstName: "Ana", lastName: "Costa" };
    });
    cy.uniqueEmail("ana.qa").then((generated) => {
      email = generated;
      cy.createUserApi(user, email);
      loginPage.login(email, user.password);
    });
    cy.contains("Logged in as").should("contain", "Ana Costa");
  });

  afterEach(() => {
    cy.deleteUserApi(email, user.password);
  });

  it("CT-RF04-01 - Compra concluída com sucesso", () => {
    productDetailPage.visit(1);
    productDetailPage.addToCart(1);
    productDetailPage.viewCart();
    cartPage.CheckoutButton.click();
    checkoutPage.PlaceOrderButton.click();

    cy.fixture("card.json").then((card) => {
      paymentPage.pay(card);
    });

    paymentPage.OrderPlaced.should("contain", "Order Placed!");
    cy.contains("Congratulations! Your order has been confirmed!").should("be.visible");
  });

  it("CT-RF04-03 - Conferência do endereço de entrega e do pedido", () => {
    productDetailPage.visit(1);
    productDetailPage.addToCart(2);
    productDetailPage.viewCart();
    cartPage.CheckoutButton.click();

    checkoutPage.DeliveryAddress
      .should("contain", "Ana Costa")
      .and("contain", "100 Main Street")
      .and("contain", "Toronto")
      .and("contain", "Ontario")
      .and("contain", "M5V 2T6")
      .and("contain", "Canada")
      .and("contain", "4165550100");
    cartPage.shouldShowItem("Blue Top", "Rs. 500", "2", "Rs. 1000");
  });
});
