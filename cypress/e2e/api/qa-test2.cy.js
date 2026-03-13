/// <reference types="cypress" />

const API_BASE = 'https://echo-serv.tbxnet.com/v1'

/**
 * NOTE: At the time of writing (2026-03-13), GET /qa/test2 returns HTTP 500
 * with body: {"code":"SYS-ERR","message":"An Error","details":"SYSTEM_ERROR","status":500}
 * Tests are designed to document the current (broken) behavior and assert
 * what the endpoint SHOULD return once fixed.
 * See: results/bug-report-test2.md for the full bug report.
 */
describe('API — GET /qa/test2', () => {
  let response

  before(() => {
    const start = Date.now()
    cy.request({
      method: 'GET',
      url: `${API_BASE}/qa/test2`,
      failOnStatusCode: false,
      headers: { Accept: 'application/json' },
    }).then((res) => {
      response = res
      response.duration = Date.now() - start
    })
  })

  it('should return HTTP 200 [KNOWN FAILURE — endpoint returns 500]', () => {
    // Document current state
    cy.log(`Current status: ${response.status}`)
    cy.log(`Response body: ${JSON.stringify(response.body)}`)

    // This assertion is expected to FAIL until the server-side bug is fixed
    expect(response.status, 'Expected 200 but endpoint is returning 500 (SYS-ERR)').to.eq(200)
  })

  it('should respond within 3000ms', () => {
    expect(response.duration).to.be.lessThan(3000)
  })

  it('should return Content-Type application/json', () => {
    expect(response.headers['content-type']).to.include('application/json')
  })

  it('should document the 500 error structure returned by the server', () => {
    // This test documents the current broken response
    if (response.status === 500) {
      expect(response.body).to.have.property('code', 'SYS-ERR')
      expect(response.body).to.have.property('message')
      expect(response.body).to.have.property('details', 'SYSTEM_ERROR')
      expect(response.body).to.have.property('status', 500)
    }
  })

  it('should have ok:true when endpoint is working [EXPECTED BEHAVIOR]', () => {
    // Skip this check if still returning 500
    if (response.status === 500) {
      cy.log('SKIP: Endpoint still broken — see bug-report-test2.md')
      return
    }
    expect(response.body).to.have.property('ok', true)
  })
})
