// Custom Cypress commands

Cypress.Commands.add('navigateToLogin', () => {
  cy.visit('/login')
  cy.get('[data-qa="login-email"]').should('be.visible')
})

Cypress.Commands.add('login', (email, password) => {
  cy.get('[data-qa="login-email"]').type(email)
  cy.get('[data-qa="login-password"]').type(password)
  cy.get('[data-qa="login-button"]').click()
})

Cypress.Commands.add('apiRequest', (method, url, body = null) => {
  const options = {
    method,
    url,
    failOnStatusCode: false,
    headers: { 'Content-Type': 'application/json' },
  }
  if (body) options.body = body
  return cy.request(options)
})
