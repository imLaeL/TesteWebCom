class LoginPage {

    constructor() {
        this.email = "[data-qa='login-email']";
        this.password = "[data-qa='login-password']";
        this.loginButton = "[data-qa='login-button']";
    }

    get Email() {
        return cy.get(this.email);
    }
    get Password() {
        return cy.get(this.password);
    }
    get LoginButton() {
        return cy.get(this.loginButton);
    }

    login(email, password) {
        cy.visit("/login");
        this.Email.type(email);
        this.Password.type(password, { log: false });
        this.LoginButton.click();
    }
}

const loginPage = new LoginPage();
export default loginPage;
