/// <reference types="cypress" />
import signupPage from "../pages/Signup/SignupPage";

describe("RF01 - Registro de usuário", () => {
  let user;
  let email;

  beforeEach(() => {
    cy.fixture("webcom-user.json").then((data) => {
      user = data;
    });
    cy.visit("/");
    cy.contains("a", "Signup / Login").click();
  });

  afterEach(() => {
    cy.deleteUserApi(email, user.password);
  });

  it("CT-RF01-01 - Cadastro com dados válidos", () => {
    cy.uniqueEmail("maria.qa").then((generated) => {
      email = generated;
      signupPage.SignupName.type(user.name);
      signupPage.SignupEmail.type(email);
      signupPage.SignupButton.click();
    });

    signupPage.TitleMrs.check();
    signupPage.BirthDay.select(user.birthDay);
    signupPage.BirthMonth.select(user.birthMonth);
    signupPage.BirthYear.select(user.birthYear);
    signupPage.Newsletter.should("not.be.checked");
    signupPage.SpecialOffers.should("not.be.checked");
    signupPage.Password.type(user.password);
    signupPage.FirstName.type(user.firstName);
    signupPage.LastName.type(user.lastName);
    signupPage.Address.type(user.address);
    signupPage.Country.select(user.country);
    signupPage.State.type(user.state);
    signupPage.City.type(user.city);
    signupPage.Zipcode.type(user.zipcode);
    signupPage.MobileNumber.type(user.mobileNumber);
    signupPage.CreateAccountButton.click();

    signupPage.AccountCreated.should("have.text", "Account Created!");
    signupPage.ContinueButton.click();
    cy.contains("Logged in as").should("contain", user.name);
  });

  it("CT-RF01-02 - Cadastro com e-mail já existente", () => {
    cy.uniqueEmail("joao.qa").then((generated) => {
      email = generated;
      cy.createUserApi(user, email);
      signupPage.SignupName.type("João Souza");
      signupPage.SignupEmail.type(email);
      signupPage.SignupButton.click();
    });

    signupPage.SignupForm.should("contain", "Email Address already exist!");
    cy.contains("Enter Account Information").should("not.exist");
  });
});
