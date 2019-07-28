const chai = require("chai");
const chaiHttp = require("chai-http");
const server = require("../index");

let should = chai.should();
chai.use(chaiHttp);

describe('v1', () => {
  	describe('/GET api/v1/mids/advisor', () => {
		it('/?country=FR&currency=EUR&brands=12039 - Should return any mid available in FR with currency EUR that belongs to brand 12039 without 3Ds', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "FR", "currency": "EUR", "brands": "12039"})
				.end((err, res) => {
					res.should.have.status(200);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.a("number").and.be.equal(12039);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("EUR");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(76);
					res.body.data.gateways.domain.should.be.equal("musixco2.com");
					done();
				});
		});

		it('/?country=DE&currency=EUR&brands=12039 - Should return an empty result, because DE is blocked by all the mids available for brand 12039', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "DE", "currency": "EUR", "brands": "12039"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.should.be.empty;
					done();
				});
		});

		it('/?country=FI&currency=EUR&brands=12039 - Should return an empty result, because FI is blocked by all the mids available for brand 12039', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "FI", "currency": "EUR", "brands": "12039"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.should.be.empty;
					done();
				});
		});

		it('/?country=FL&currency=EUR&brands=12039 - Should return an empty result, because FL is blocked by all the mids available for brand 12039', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "FL", "currency": "EUR", "brands": "12039"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.should.be.empty;
					done();
				});
		});

		it('/?country=FR&currency=EUR&brands=12039&bin_number=123456 - Should return an empty result, because 123456 bin number is blocked by all the mids available for brand 12039', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "FR", "currency": "EUR", "brands": "12039", "bin_number": "123456"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.should.be.empty;
					done();
				});
		});

		it('/?country=FR&currency=EUR&brands=12039&bin_number=938475 - Should return an empty result, because 938475 bin number is blocked by all the mids available for brand 12039', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "FR", "currency": "EUR", "brands": "12039", "bin_number": "938475"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.should.be.empty;
					done();
				});
		});

		it('/?country=IT&currency=EUR&brands=12039 - Should return a gateway with 3Ds enabled, because country IT is set in force3Ds action by all the mids available for brand 12039', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "IT", "currency": "EUR", "brands": "12039"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.equal(12039);
					res.body.data.gateways.currency.should.be.equal("EUR");
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(13);
					res.body.data.gateways.domain.should.be.equal("musixco1.com");
					done();
				});
		});

		it('/?country=FR&currency=EUR&brands=12039&bin_number=475787 - Should return a gateway with 3Ds enabled, because bin number 475787 is set in force3Ds action by all the mids available for brand 12039', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "FR", "currency": "EUR", "brands": "12039", "bin_number": "475787"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.equal(12039);
					res.body.data.gateways.currency.should.be.equal("EUR");
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco1.com");
					done();
				});
		});

		it('/?country=FR&currency=EUR&brands=12039&has_3ds=true - Should return a gateway with 3Ds enabled, neither country nor bin number are set in force3Ds action, client passed has_3ds=true, return all mids available for brand 12039', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "FR", "currency": "EUR", "brands": "12039", "has_3ds": true})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.equal(12039);
					res.body.data.gateways.currency.should.be.equal("EUR");
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(13);
					res.body.data.gateways.domain.should.be.equal("musixco1.com");
					done();
				});
		});

		it('/?country=FR&currency=EUR&categories=9 - Should return any mid available in FR with currency EUR that belongs to category 9 without 3Ds', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "FR", "currency": "EUR", "categories": "9"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(1298);
					res.body.data.brand.should.be.a("number").and.be.equal(876);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("EUR");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(42);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco2.com");
					done();
				});
		});

		it('/?country=DK&currency=DKK&categories=9 - Should return any mid available in DK with currency DKK that belongs to category 9 without 3Ds', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "DK", "currency": "DKK", "categories": "9"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(1298);
					res.body.data.brand.should.be.a("number").and.be.equal(876);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("DKK");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(10);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("mybrand.com");
					done();
				});
		});

		it('/?country=US&currency=USD&categories=9 - Should return any mid available in US with currency USD that belongs to category 9 without 3Ds', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "US", "currency": "USD", "categories": "9"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.a("number").and.be.equal(12039);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("USD");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(87);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("mybrand.com");
					done();
				});
		});

		it('/?country=US&currency=USD&categories=9&has_3ds=true - Should return any mid available in US with currency USD that belongs to category 9 with 3Ds', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "US", "currency": "USD", "categories": "9", "has_3ds": true})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.a("number").and.be.equal(12039);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("USD");
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(32);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("mybrand2.com");
					done();
				});
		});

		it('/?country=DE&currency=DKK&categories=9&bin_number=987673 - Should return a gateway with 3Ds enabled, because bin_number 987673 is set in force3Ds action by all the mids available for category 9', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "DE", "currency": "DKK", "categories": "9", "bin_number": "987673"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(1298);
					res.body.data.brand.should.be.a("number").and.be.equal(876);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("DKK");
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(55);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("mybrand2.com");
					done();
				});
		});

		it('/?country=DK&currency=DKK&brands=12039,876 - Should return a gateway for brand 876 without 3Ds, because brand 12039 blocks country DK', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "DK", "currency": "DKK", "brands": "12039,876"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(1298);
					res.body.data.brand.should.be.a("number").and.be.equal(876);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("DKK");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(10);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("mybrand.com");
					done();
				});
		});

		it('/?country=CA&currency=CAD&brands=12039,876 - Should return a gateway for brand 12039 without 3Ds, because brand 876 does not have gateway CAD', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "CA", "currency": "CAD", "brands": "12039,876"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.a("number").and.be.equal(12039);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("CAD");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(35);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco5.com");
					done();
				});
		});

		it('/?country=DK&currency=DKK&brands=645,8749 - Should return a gateway for Mid 863 with 3Ds for brand 8749, even though both brands have mids with gateway DKK with 3Ds enabled, brand 8749 has less lead count', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "DK", "currency": "DKK", "brands": "645,8749"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(863);
					res.body.data.brand.should.be.a("number").and.be.equal(8749);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("DKK");
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(3);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco31.com");
					done();
				});
		});
		
		it('/?country=DK&currency=DKK&brands=645 - Should return an empty result, because there is no gateway DKK for country DK available for brand 645 without 3Ds', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "DK", "currency": "DKK", "brands": "645"})
				.end((err, res) => {
					res.should.have.status(200);
					res.body.should.be.empty;
					done();
				});
		});

		it('/?country=DK&currency=DKK&brands=645&has_3ds=true - Should return one gateway DKK for DK with 3Ds enabled for brand 645', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "DK", "currency": "DKK", "brands": "645", "has_3ds": true})
				.end((err, res) => {
					res.should.have.status(200);
				  	should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(145);
					res.body.data.brand.should.be.a("number").and.be.equal(645);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("DKK");
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(53);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("mybrand8.com");
					done();
				});
		});

		it('/?country=US&currency=USD&categories=1,3,4,5 - Should return gateway USD for mid 863 with 3Ds disabled ', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "US", "currency": "USD", "categories": "1,3,4,5"})
				.end((err, res) => {
					res.should.have.status(200);
				  	should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(863);
					res.body.data.brand.should.be.a("number").and.be.equal(8749);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("USD");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(52);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("mybrand12.com");
					done();
				});
		});

		it('/?country=US&currency=USD&categories=1,3,4,5&has_3ds=true - Should return gateway USD for mid 8635 with 3Ds enabled ', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "US", "currency": "USD", "categories": "1,3,4,5", "has_3ds": true})
				.end((err, res) => {
					res.should.have.status(200);
				  	should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.a("number").and.be.equal(12039);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("USD");
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(32);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("mybrand2.com");
					done();
				});
		});

		it('/?country=IT&currency=EUR&categories=1,3,4,5 - Should return gateway EUR for mid 8635 with 3Ds enabled, because IT has force3Ds enabled for any of the returned mids', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "IT", "currency": "EUR", "categories": "1,3,4,5"})
				.end((err, res) => {
					res.should.have.status(200);
				  	should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.a("number").and.be.equal(12039);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("EUR");
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(13);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco1.com");
					done();
				});
		});

		it('/?country=CA&currency=CAD&categories=1,3,4,5&bin_number=987673 - Should return a CAD gateway for Mid 8635 with 3Ds disabled', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "CA", "currency": "CAD", "categories": "1,3,4,5", "bin_number": "987673"})
				.end((err, res) => {
					res.should.have.status(200);
				  	should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.a("number").and.be.equal(12039);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("CAD");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(35);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco5.com");
					done();
				});
		});

		it('/?country=BE&currency=EUR&mcc=89 - Should return the best gateway EUR for country EN from all mids with mcc 89 with 3Ds disabled', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "BE", "currency": "EUR", "mcc": "89"})
				.end((err, res) => {
					res.should.have.status(200);
				  	should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(863);
					res.body.data.brand.should.be.a("number").and.be.equal(8749);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("EUR");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(67);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco23.com");
					done();
				});
		});

		it('/?country=IT&currency=EUR&mcc=89 - Should return the best gateway EUR for country IT from all mids with mcc 89 with 3Ds enabled', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "IT", "currency": "EUR", "mcc": "89"})
				.end((err, res) => {
					res.should.have.status(200);
				  	should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(863);
					res.body.data.brand.should.be.a("number").and.be.equal(8749);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("EUR");
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(44);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco14.com");
					done();
				});
		});

		it('/?country=BE&currency=EUR&mcc=89&has_3ds=true - Should return the best gateway EUR for country BE from all mids with mcc 89 with 3Ds enabled', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "BE", "currency": "EUR", "mcc": "89", "has_3ds": true})
				.end((err, res) => {
					res.should.have.status(200);
				  	should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(863);
					res.body.data.brand.should.be.a("number").and.be.equal(8749);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("EUR");
					res.body.data.gateways.has3Ds.should.be.true;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(44);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco14.com");
					done();
				});
		});

		it('/?country=UK&currency=GBP&mcc=89&has_3ds=true - Should return empty result, no gateway GBP available for MCC 89 with 3Ds enabled', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "UK", "currency": "GBP", "mcc": "89", "has_3ds": true})
				.end((err, res) => {
					res.should.have.status(200);
				  	res.body.should.be.empty;
					done();
				});
		});

		it('/?country=UK&currency=GBP&mcc=89 - Should return empty result, no gateway GBP available for MCC 89 with 3Ds disabled', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "UK", "currency": "GBP", "mcc": "89"})
				.end((err, res) => {
					res.should.have.status(200);
				  	res.body.should.be.empty;
					done();
				});
		});

		it('/?country=CA&currency=CAD&categories=1,3,4,5&used_mids=8635,836,1298,145 - Should return an empty result, because all the mids were used', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "CA", "currency": "CAD", "categories": "1,3,4,5", "used_mids": "8635,836,1298,145"})
				.end((err, res) => {
					res.should.have.status(200);
				  	res.body.should.be.empty;
					done();
				});
		});

		it('/?country=CA&currency=CAD&categories=1,3,4,5&used_mids=836,1298,145 - Should return one gateway CAD from Mid 8635 with 3Ds disabled', (done) => {
			chai.request("http://localhost:3000")
				.get("/api/v1/mids/advisor")
				.query({"country": "CA", "currency": "CAD", "categories": "1,3,4,5", "used_mids": "836,1298,145"})
				.end((err, res) => {
					res.should.have.status(200);
					should.exist(res.body);
					res.body.data.mid.should.be.a("number").and.be.equal(8635);
					res.body.data.brand.should.be.a("number").and.be.equal(12039);
					res.body.data.mcc.should.be.a("number");
					res.body.data.gateways.currency.should.be.equal("CAD");
					res.body.data.gateways.has3Ds.should.be.false;
					res.body.data.gateways.leads.should.be.below(res.body.data.cap).and.be.equal(35);
					res.body.data.gateways.enabled.should.be.true;
					res.body.data.gateways.domain.should.be.equal("musixco5.com");
					done();
				});
		});
	});
});