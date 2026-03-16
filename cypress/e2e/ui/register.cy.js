/// <reference types="cypress" />

describe('User Registration', () => {
  let user
  let uniqueEmail

  before(() => {
    cy.fixture('user').then((data) => {
      user = data
      // Generate unique email on each test run to avoid "already exists" conflict
      const timestamp = Date.now()
      uniqueEmail = `testuser_tbx_${timestamp}@yopmail.com`
    })
  })

  beforeEach(() => {
    cy.visit('/login')
  })

  it('should register a new user successfully', () => {
    // Fill signup form (name + email)
    cy.get('[data-qa="signup-name"]').type(user.name)
    cy.get('[data-qa="signup-email"]').type(uniqueEmail)
    cy.get('[data-qa="signup-button"]').click()

    // Account information page
    cy.url().should('include', '/signup')
    cy.contains('Enter Account Information').should('be.visible')

    // Select title
    cy.get('#id_gender1').check()

    // Password
    cy.get('[data-qa="password"]').type(user.password)

    // Date of birth
    cy.get('[data-qa="days"]').select(user.dob.day)
    cy.get('[data-qa="months"]').select(user.dob.month)
    cy.get('[data-qa="years"]').select(user.dob.year)

    // Newsletter & offers
    cy.get('#newsletter').check()
    cy.get('#optin').check()

    // Address information
    cy.get('[data-qa="first_name"]').type(user.firstName)
    cy.get('[data-qa="last_name"]').type(user.lastName)
    cy.get('[data-qa="company"]').type(user.address.company)
    cy.get('[data-qa="address"]').type(user.address.address1)
    cy.get('[data-qa="address2"]').type(user.address.address2)
    cy.get('[data-qa="country"]').select(user.address.country)
    cy.get('[data-qa="state"]').type(user.address.state)
    cy.get('[data-qa="city"]').type(user.address.city)
    cy.get('[data-qa="zipcode"]').type(user.address.zipcode)
    cy.get('[data-qa="mobile_number"]').type(user.phone)

    // Submit
    cy.get('[data-qa="create-account"]').click()

    // Verify account created
    cy.url().should('include', '/account_created')
    cy.contains('Account Created!').should('be.visible')
    cy.get('[data-qa="continue-button"]').click()

    // Verify logged in state
    cy.contains(`Logged in as ${user.name}`).should('be.visible')
  })

  it('should show error when registering with an existing email', () => {
    cy.get('[data-qa="signup-name"]').type(user.name)
    cy.get('[data-qa="signup-email"]').type(uniqueEmail)
    cy.get('[data-qa="signup-button"]').click()

    cy.contains('Email Address already exist!').should('be.visible')
  })
})
