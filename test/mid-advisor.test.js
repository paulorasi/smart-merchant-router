const chai = require("chai")
const chaiHttp = require("chai-http")
const server = require("../index")

let should = chai.should()
chai.use(chaiHttp)

describe('v1', () => {
  describe('/GET api/v1/mids/advisor?country=FR&currency=EUR&categories=2', () => {
    it('should return the best mid for category 2', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "FR", "currency": "EUR", "categories": "2"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		
      		res.body.data.mid.should.be.a("number")
      		res.body.data.categories.should.be.a("array").that.includes(2)
      		res.body.data.gateways.currency.should.be.equal("EUR")
      		res.body.data.gateways.has3Ds.should.be.false
      		res.body.data.gateways.leads.should.be.below(res.body.data.cap)
      		
      		done()
      	})
    })
  })
})