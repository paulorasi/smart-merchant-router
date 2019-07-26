const chai = require("chai")
const chaiHttp = require("chai-http")
const server = require("../index")

let should = chai.should()
chai.use(chaiHttp)

describe('v1', () => {
  describe('/GET api/v1/mids/advisor', () => {
    
    // it('/?country=FR&currency=EUR&categories=2 - Should return any mid available in FR with currency EUR that belongs to category 2 without 3Ds', (done) => {
    //   chai.request("http://localhost:3000")
    //   	.get("/api/v1/mids/advisor")
    //   	.query({"country": "FR", "currency": "EUR", "categories": "2"})
    //   	.end((err, res) => {
    //   		res.should.have.status(200)
    //   		res.body.data.mid.should.be.a("number")
    //   		res.body.data.brand.should.be.a("number")
    //   		res.body.data.mcc.should.be.a("number")
    //   		res.body.data.categories.should.be.a("array").that.includes(2)
    //   		res.body.data.gateways.currency.should.be.equal("EUR")
    //   		res.body.data.gateways.has3Ds.should.be.false
    //   		res.body.data.gateways.leads.should.be.below(res.body.data.cap)
    //   		res.body.data.gateways.enabled.should.be.true
    //   		done()
    //   	})
    // })

    it('/?country=FR&currency=EUR&brands=12039 - Should return any mid available in FR with currency EUR that belongs to brand 12039 without 3Ds', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "FR", "currency": "EUR", "brands": "12039"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		res.body.data.mid.should.be.a("number")
      		res.body.data.brand.should.be.a("number").and.be.equal(12039)
      		res.body.data.mcc.should.be.a("number")
      		res.body.data.gateways.currency.should.be.equal("EUR")
      		res.body.data.gateways.has3Ds.should.be.false
      		res.body.data.gateways.enabled.should.be.true
      		res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(13)
      		done()
      	})
    })

    /**
     * Returning empty results when country is blocked by the mids for the given brands.
     *
     * 1. Country
     * 2. Currency
     * 3. Brands
     */
    it('/?country=DE&currency=EUR&brands=12039 - Should return an empty result, because DE is blocked by all the mids available for brand 12039', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "DE", "currency": "EUR", "brands": "12039"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		should.exist(res.body)
      		res.body.should.be.empty
      		done()
      	})
    })
    it('/?country=FI&currency=EUR&brands=12039 - Should return an empty result, because FI is blocked by all the mids available for brand 12039', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "FI", "currency": "EUR", "brands": "12039"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		should.exist(res.body)
      		res.body.should.be.empty
      		done()
      	})
    })
    it('/?country=FL&currency=EUR&brands=12039 - Should return an empty result, because FL is blocked by all the mids available for brand 12039', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "FL", "currency": "EUR", "brands": "12039"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		should.exist(res.body)
      		res.body.should.be.empty
      		done()
      	})
    })

    /**
     * Returning empty results when bin_number is blocked by the mids for the given brands.
     *
     * 1. Country
     * 2. Currency
     * 3. Brands
     * 4. Bin Number
     */
    it('/?country=FR&currency=EUR&brands=12039&bin_number=123456 - Should return an empty result, because 123456 bin number is blocked by all the mids available for brand 12039', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "FR", "currency": "EUR", "brands": "12039", "bin_number": "123456"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		should.exist(res.body)
      		res.body.should.be.empty
      		done()
      	})
    })
    it('/?country=FR&currency=EUR&brands=12039&bin_number=475787 - Should return an empty result, because 475787 bin number is blocked by all the mids available for brand 12039', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "FR", "currency": "EUR", "brands": "12039", "bin_number": "475787"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		should.exist(res.body)
      		res.body.should.be.empty
      		done()
      	})
    })
    it('/?country=FR&currency=EUR&brands=12039&bin_number=938475 - Should return an empty result, because 938475 bin number is blocked by all the mids available for brand 12039', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "FR", "currency": "EUR", "brands": "12039", "bin_number": "938475"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		should.exist(res.body)
      		res.body.should.be.empty
      		done()
      	})
    })

    /**
     * Return only 3Ds gateways when country or bin_number match force3Ds action. Or when client passes has_3ds=true
     *
     * 1. Country
     * 2. Currency
     * 3. Brands
     * 4. Bin Number
     * 5. Has 3Ds
     */
    it('/?country=IT&currency=EUR&brands=12039 - Should return a gateway with 3Ds enabled, because country IT is set in force3Ds action by all the mids available for brand 12039', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "IT", "currency": "EUR", "brands": "12039"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		res.body.data.brand.should.be.equal(12039)
      		res.body.data.gateways.currency.should.be.equal("EUR")
      		res.body.data.gateways.enabled.should.be.true
      		res.body.data.gateways.has3Ds.should.be.true
      		done()
      	})
    })
    it('/?country=FR&currency=EUR&brands=12039&bin_number=987673 - Should return a gateway with 3Ds enabled, because bin number 987673 is set in force3Ds action by all the mids available for brand 12039', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "FR", "currency": "EUR", "brands": "12039", "bin_number": "987673"})
      	.end((err, res) => {
      		res.should.have.status(200)
      		res.body.data.brand.should.be.equal(12039)
      		res.body.data.gateways.currency.should.be.equal("EUR")
      		res.body.data.gateways.enabled.should.be.true
      		res.body.data.gateways.has3Ds.should.be.true
      		done()
      	})
    })
    it('/?country=FR&currency=EUR&brands=12039&has_3ds=true - Should return a gateway with 3Ds enabled, neither country nor bin number are set in force3Ds action, client passed has_3ds=true, return all mids available for brand 12039', (done) => {
      chai.request("http://localhost:3000")
      	.get("/api/v1/mids/advisor")
      	.query({"country": "FR", "currency": "EUR", "brands": "12039", "has_3ds": true})
      	.end((err, res) => {
      		res.should.have.status(200)
      		res.body.data.brand.should.be.equal(12039)
      		res.body.data.gateways.currency.should.be.equal("EUR")
      		res.body.data.gateways.enabled.should.be.true
      		res.body.data.gateways.has3Ds.should.be.true
      		done()
      	})
    })
  })
})