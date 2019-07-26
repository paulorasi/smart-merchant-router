const app = require("express")()

const MongoClient = require('mongodb').MongoClient
MongoClient.connect("mongodb://mongo/lm", (err, mongo) => {
	app.get("/api/v1/mids/advisor", (req, res) => {
		// Setting up database connection
		let lm = mongo.db("lm")
		lm.collection("mids")
			.aggregate(
				{
					$project: {
						mid: true,
						actions: true,
						categories: true,
						brand: true,
						mcc: true,
						gateways: true,
						cap: true
					}
				},
				{
					$match: {
						"actions.blocked.countries": {
							$nin: [req.query.country] // [] is acceptable
						},
						"actions.blocked.bins": {
							$nin: [req.query.bin_number] // [] is acceptable
						},
						$or: [
							{
								"categories": {
									$in: [parseInt(req.query.categories)]
								}
							},
							{
								"brand": {
									$in: [parseInt(req.query.brands)]
								}
							},
							{
								"mcc": {
									$in: [parseInt(req.query.mcc)]
								}
							}
						]
					}
				},
				{
					$addFields: {
						"gateways.has3Ds": {
							$cond: [
								{
									$or: [
										{
											$in: [
												req.query.bin_number,
												"$actions.force3Ds.bins"
											]
										},
										{
											$in: [
												req.query.country,
												"$actions.force3Ds.countries"
											]
										},
										{
											$eq: [
												req.query.has_3ds, // has_3ds=true input parameter value
												true
											]
										}
									]
								},
								true,
								false
							]
						}
					}
				},
				{
					$unwind: "$gateways"
				},
				{
					$sort: {
						"gateways.leads": 1
					}
				},
				{
					$match: {
						"gateways.currency": req.query.currency,
						"gateways.enabled": {
							$eq: true
						},
						$expr: {
							$lt: [
								"$gateways.leads",
								"$cap"
							]
						}
					}
				},
				{
					$limit: 1
				}
			)
			.toArray((err, data) => {
				res.send({
					"data": data[0]
				})
			})
	})
	app.listen(3000)
})