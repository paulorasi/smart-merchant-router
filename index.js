const app = require("express")();
const MongoClient = require('mongodb').MongoClient;

MongoClient.connect("mongodb://mongo/lm", (err, mongo) => {
	app.get("/api/v1/mids/advisor", (req, res) => {
		let brands = [];
		if (req.query.brands) {
			brands = req.query.brands.split(",").map(Number)
		}

		let categories = [];
		if (req.query.categories) {
			categories = req.query.categories.split(",").map(Number)
		}

		let usedMids = [];
		if (req.query.used_mids) {
			usedMids = req.query.used_mids.split(",").map(Number)
		}

		console.log("Request:");
		console.log(req.query);

		mongo.db("lm").collection("mids")
			.aggregate(
				[
					{
						$match: {
							"mid": {$nin: usedMids},
							"actions.blocked.countries": {$nin: [req.query.country]},
							"actions.blocked.bins": {$nin: [parseInt(req.query.bin_number)]},
							$or: [
								{"categories": {$in: categories}},
								{"brand": {$in: brands}},
								{"mcc": {$in: [parseInt(req.query.mcc)]}}
							]
						}
					},
					{
						$addFields: {
							"force3Ds": {
								$cond: [
									{
										$or: [
											{$in: [parseInt(req.query.bin_number), "$actions.force3Ds.bins"]},
											{$in: [req.query.country, "$actions.force3Ds.countries"]},
											{$eq: [req.query.has_3ds === "true", true]}
										]
									},
									true,
									false
								]
							}
						}
					},
					{$unwind: "$gateways"},
					{$sort: {"gateways.leads": 1}},
					{
						$match: {
							"gateways.currency": {$eq: req.query.currency},
							"gateways.enabled": {$eq: true},
							$expr: {
								$lt: ["$gateways.leads", "$cap"]
							}
						}
					},
					{
						$match: {
							$expr: {
								$eq: ["$gateways.has3Ds", "$force3Ds"]
							}
						}
					},
					{$limit: 1},
					{$project: {mid: true, brand: true, mcc: true, gateways: true, cap: true}}
				],
				(err, data) => {
					data.toArray().then((data) => {
						console.log("Response:");
						console.log(data);
						console.log("------------------------------------------------------------------");
						res.send({
							data: data[0]
						})
					});
				}
			)
	});
	app.listen(3000);
});