/// <reference types="cypress" />

const API_BASE = 'https://echo-serv.tbxnet.com/v1'

describe('API — GET /qa/test1', () => {
  let response

  before(() => {
    const start = Date.now()
    cy.request({
      method: 'GET',
      url: `${API_BASE}/qa/test1`,
      failOnStatusCode: false,
      headers: { Accept: 'application/json' },
    }).then((res) => {
      response = res
      response.duration = Date.now() - start
    })
  })

  it('should return HTTP 200', () => {
    expect(response.status).to.eq(200)
  })

  it('should respond within 3000ms', () => {
    expect(response.duration).to.be.lessThan(3000)
  })

  it('should return Content-Type application/json', () => {
    expect(response.headers['content-type']).to.include('application/json')
  })

  it('should have ok:true in the response body', () => {
    expect(response.body).to.have.property('ok', true)
  })

  it('should include a date field in ISO 8601 format', () => {
    expect(response.body).to.have.property('date')
    const date = new Date(response.body.date)
    expect(date.toString()).not.to.eq('Invalid Date')
  })
})
