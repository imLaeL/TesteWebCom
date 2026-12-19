/// <reference types="cypress" />

// The API answers HTTP 200 for every call and puts the real status in the
// "responseCode" field. It also sends JSON as text/html, so the body is parsed here.
const parseBody = (response) => {
  return JSON.parse(response.body);
};

describe("API - WebCom", () => {
  it("API-01 - GET productsList retorna a lista de produtos (RF02)", () => {
    cy.request("/api/productsList").then((response) => {
      expect(response.status).to.eq(200);
      const body = parseBody(response);
      expect(body.responseCode).to.eq(200);
      expect(body.products).to.be.an("array").and.not.be.empty;
      body.products.forEach((product) => {
        expect(product).to.include.all.keys("id", "name", "price", "brand", "category");
      });
    });
  });

  it("API-02 - POST searchProduct retorna só produtos do termo buscado (RF02)", () => {
    cy.request({
      method: "POST",
      url: "/api/searchProduct",
      form: true,
      body: { search_product: "top" },
    }).then((response) => {
      const body = parseBody(response);
      expect(body.responseCode).to.eq(200);
      expect(body.products.map((product) => product.name)).to.include("Blue Top");
      body.products.forEach((product) => {
        const text = `${product.name} ${product.category.category}`.toLowerCase();
        expect(text).to.contain("top");
      });
    });
  });

  it("API-03 - Conta criada pela API é aceita no verifyLogin (RF01)", () => {
    cy.fixture("webcom-user.json").then((user) => {
      cy.uniqueEmail("api.qa").then((email) => {
        cy.createUserApi(user, email);

        cy.request({
          method: "POST",
          url: "/api/verifyLogin",
          form: true,
          body: { email, password: user.password },
        }).then((response) => {
          const body = parseBody(response);
          expect(body.responseCode).to.eq(200);
          expect(body.message).to.eq("User exists!");
        });

        cy.deleteUserApi(email, user.password);
      });
    });
  });

  it("API-04 - verifyLogin com dados inválidos retorna usuário não encontrado (RF01)", () => {
    cy.request({
      method: "POST",
      url: "/api/verifyLogin",
      form: true,
      body: { email: "nao.existe.qa@example.com", password: "SenhaErrada1" },
    }).then((response) => {
      const body = parseBody(response);
      expect(body.responseCode).to.eq(404);
      expect(body.message).to.eq("User not found!");
    });
  });
});
