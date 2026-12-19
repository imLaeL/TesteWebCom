// Builds a unique e-mail per run so account tests can be repeated.
Cypress.Commands.add("uniqueEmail", (prefix) => {
    return cy.wrap(`${prefix}.${Date.now()}@example.com`);
});

// Creates an account through the public API (used as test precondition).
Cypress.Commands.add("createUserApi", (user, email) => {
    cy.request({
        method: "POST",
        url: "/api/createAccount",
        form: true,
        body: {
            name: user.name,
            email: email,
            password: user.password,
            title: "Mrs",
            birth_date: "10",
            birth_month: "5",
            birth_year: "1990",
            firstname: user.firstName,
            lastname: user.lastName,
            company: "",
            address1: user.address,
            address2: "",
            country: user.country,
            zipcode: user.zipcode,
            state: user.state,
            city: user.city,
            mobile_number: user.mobileNumber,
        },
    }).its("body").should("include", "User created!");
});

// Deletes a test account through the public API (cleanup).
Cypress.Commands.add("deleteUserApi", (email, password) => {
    cy.request({
        method: "DELETE",
        url: "/api/deleteAccount",
        form: true,
        body: { email, password },
    });
});
