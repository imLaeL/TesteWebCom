class SignupPage {

    constructor() {
        this.signupName = "[data-qa='signup-name']";
        this.signupEmail = "[data-qa='signup-email']";
        this.signupButton = "[data-qa='signup-button']";
        this.signupForm = ".signup-form";
        this.titleMrs = "#id_gender2";
        this.password = "[data-qa='password']";
        this.birthDay = "[data-qa='days']";
        this.birthMonth = "[data-qa='months']";
        this.birthYear = "[data-qa='years']";
        this.newsletter = "#newsletter";
        this.specialOffers = "#optin";
        this.firstName = "[data-qa='first_name']";
        this.lastName = "[data-qa='last_name']";
        this.address = "[data-qa='address']";
        this.country = "[data-qa='country']";
        this.state = "[data-qa='state']";
        this.city = "[data-qa='city']";
        this.zipcode = "[data-qa='zipcode']";
        this.mobileNumber = "[data-qa='mobile_number']";
        this.createAccountButton = "[data-qa='create-account']";
        this.accountCreated = "[data-qa='account-created']";
        this.continueButton = "[data-qa='continue-button']";
    }

    get SignupName() {
        return cy.get(this.signupName);
    }
    get SignupEmail() {
        return cy.get(this.signupEmail);
    }
    get SignupButton() {
        return cy.get(this.signupButton);
    }
    get SignupForm() {
        return cy.get(this.signupForm);
    }
    get TitleMrs() {
        return cy.get(this.titleMrs);
    }
    get Password() {
        return cy.get(this.password);
    }
    get BirthDay() {
        return cy.get(this.birthDay);
    }
    get BirthMonth() {
        return cy.get(this.birthMonth);
    }
    get BirthYear() {
        return cy.get(this.birthYear);
    }
    get Newsletter() {
        return cy.get(this.newsletter);
    }
    get SpecialOffers() {
        return cy.get(this.specialOffers);
    }
    get FirstName() {
        return cy.get(this.firstName);
    }
    get LastName() {
        return cy.get(this.lastName);
    }
    get Address() {
        return cy.get(this.address);
    }
    get Country() {
        return cy.get(this.country);
    }
    get State() {
        return cy.get(this.state);
    }
    get City() {
        return cy.get(this.city);
    }
    get Zipcode() {
        return cy.get(this.zipcode);
    }
    get MobileNumber() {
        return cy.get(this.mobileNumber);
    }
    get CreateAccountButton() {
        return cy.get(this.createAccountButton);
    }
    get AccountCreated() {
        return cy.get(this.accountCreated);
    }
    get ContinueButton() {
        return cy.get(this.continueButton);
    }
}

const signupPage = new SignupPage();
export default signupPage;
