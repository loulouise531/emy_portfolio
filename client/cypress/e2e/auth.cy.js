describe("Authentication and Role Permissions", () => {
  const baseUrl = "http://localhost:5173";

  it("redirects visitors away from the admin dashboard", () => {
    cy.clearLocalStorage();
    cy.visit(`${baseUrl}/admin`);

    cy.url().should("include", "/signin");
  });

  it("prevents regular users from accessing admin pages", () => {
    cy.env(["USER_EMAIL", "USER_PASSWORD"]).then(
      ({ USER_EMAIL, USER_PASSWORD }) => {
        cy.visit(`${baseUrl}/signin`);

        cy.get("#email").type(USER_EMAIL);
        cy.get("#password").type(USER_PASSWORD, {
          log: false
        });

        cy.contains("button", "Sign In").click();

        cy.url().should("eq", `${baseUrl}/`);

        cy.visit(`${baseUrl}/admin`);

        cy.url().should("eq", `${baseUrl}/`);
      }
    );
    it("allows an administrator to sign in and access management pages", () => {
        cy.env(["ADMIN_EMAIL", "ADMIN_PASSWORD"]).then(
            ({ ADMIN_EMAIL, ADMIN_PASSWORD }) => {
                cy.visit(`${baseUrl}/signin`);
                cy.get("#email").type(ADMIN_EMAIL);
                cy.get("#password").type(ADMIN_PASSWORD, {
                log: false
            });
            cy.contains("button", "Sign In").click();
            cy.url().should("eq", `${baseUrl}/admin`);
            cy.contains("nav a", "Admin Dashboard").should("be.visible");
            cy.contains("button", "Sign Out").should("be.visible");

      cy.visit(`${baseUrl}/admin/projects`);
      cy.url().should("include", "/admin/projects");

      cy.visit(`${baseUrl}/admin/qualifications`);
      cy.url().should("include", "/admin/qualifications");

      cy.visit(`${baseUrl}/admin/contacts`);
      cy.url().should("include", "/admin/contacts");
    }
  );
});
  });
});