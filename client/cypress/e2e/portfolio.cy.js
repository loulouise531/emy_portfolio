describe("Portfolio Website", () => {
    beforeEach(() => {
    cy.visit("http://localhost:5173");
    });

it("loads the homepage successfully", () => {
    cy.url().should("eq", "http://localhost:5173/");
    cy.get("h1").should("be.visible");
});

it("displays the portfolio navigation", () => {
    cy.get("nav").should("be.visible");
});

it("navigates to the About page", () => {
    cy.contains("nav a", "About").click();
    cy.url().should("include", "/about");
});

it("navigates to the Projects page", () => {
    cy.contains("nav a", "Projects").click();
    cy.url().should("include", "/projects");
});

it("navigates to the Education page", () => {
    cy.contains("nav a", "Education").click();
    cy.url().should("include", "/education");
});

it("navigates to the Contact page", () => {
    cy.contains("nav a", "Contact").click();
    cy.url().should("include", "/contact");
});

it("allows a visitor to submit the contact form", () => {
  const uniqueEmail = `cypress${Date.now()}@example.com`;

  cy.intercept("POST", "http://localhost:3000/api/contacts")
    .as("submitContact");

  cy.visit("http://localhost:5173/contact");

  cy.get('input[name="firstName"]').type("Cypress");
  cy.get('input[name="lastName"]').type("Tester");
  cy.get('input[name="phone"]').type("5195550123");
  cy.get('input[name="email"]').type(uniqueEmail);
  cy.get('textarea[name="message"]').type(
    "This is an automated test submission."
  );

  cy.get('button[type="submit"]').click();

  cy.wait("@submitContact").then(({ request, response }) => {
    expect(response.statusCode).to.equal(201);
    expect(request.body.email).to.equal(uniqueEmail);
    expect(request.body.firstname).to.equal("Cypress");
  });

  cy.contains(
    "Thank you for contacting me! Your message has been submitted."
  ).should("be.visible");

  cy.get('input[name="firstName"]').should("have.value", "");
});

it("allows a new user to sign up and sign in", () => {
    const email = `cypress${Date.now()}@example.com`;
    const password = "CypressTest123!";
    cy.visit("http://localhost:5173/signup");
    cy.intercept("POST", "http://localhost:3000/api/users")
    .as("signup");
    cy.get("#name").type("Cypress Test User");
    cy.get("#email").type(email);
    cy.get("#password").type(password);
    cy.contains("button", "Sign Up").click();
    cy.wait("@signup").then((interception) => {
    expect(interception.response.statusCode).to.be.within(200, 299);
    });
    cy.contains(
    "Account created successfully! Redirecting to sign in..."
    ).should("be.visible");
    cy.url({ timeout: 5000 }).should("include", "/signin");
    cy.intercept("POST", "http://localhost:3000/auth/signin")
    .as("signin");
    cy.get("#email").type(email);
    cy.get("#password").type(password);
    cy.contains("button", "Sign In").click();
    cy.wait("@signin").then((interception) => {
    expect(interception.response.statusCode).to.equal(200);
    expect(interception.response.body.user.role).to.equal("user");
    });
    cy.url().should("eq", "http://localhost:5173/");
});
});