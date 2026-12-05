describe("Teste backend", () => {
    it("T01 - Requisição GET", () => {
        cy.request("https://httpbin.org/get").should(function (response) {
            const { status, statusText } = response;
            expect(status).to.be.equal(200);
            expect(statusText).to.be.equal("OK");
        })
    });

    it("T02 - Requisição POST", () => {
        cy.request({
            method: "POST",
            url: "https://httpbin.org/post",
            body: {
                name: "Isaque",
                age: 33
            }
        }).should(function (response) {
            const { status, statusText } = response;
            expect(status).to.be.equal(200);
            expect(statusText).to.be.equal("OK");
        })
    })

    it("T03 - Requisição POST sem should", () => {
        cy.request({
            method: "POST",
            url: "https://httpbin.org/post",
            body: {
                name: "Isaque",
                age: 33
            }
        }).its("body").should("not.be.empty")
    })
});

