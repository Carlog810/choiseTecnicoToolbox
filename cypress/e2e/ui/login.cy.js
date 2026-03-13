/// <reference types="cypress" />

describe('User Login', () => {
  let user

  before(() => {
    cy.fixture('user').then((data) => {
      user = data
    })
  })

  beforeEach(() => {
    cy.visit('/login')
    cy.contains('Login to your account').should('be.visible')
  })

  it('should log in successfully with valid credentials', () => {
    cy.login(user.email, user.password)

    cy.url().should('eq', `${Cypress.config('baseUrl')}/`)
    cy.contains(`Logged in as ${user.name}`).should('be.visible')
    cy.get('a[href="/logout"]').should('be.visible')
  })

  it('should show error with invalid credentials', () => {
    cy.login('invalid@example.com', 'wrongpassword')

    cy.contains('Your email or password is incorrect!').should('be.visible')
    cy.url().should('include', '/login')
  })

  it('should show error with empty fields', () => {
    cy.get('[data-qa="login-button"]').click()

    // HTML5 validation prevents submission; email field should be focused/invalid
    cy.get('[data-qa="login-email"]').then(($el) => {
      expect($el[0].validity.valid).to.be.false
    })
  })

  it('should redirect to login page when accessing protected route while logged out', () => {
    cy.visit('/delete_account')
    cy.url().should('include', '/login')
  })
})
