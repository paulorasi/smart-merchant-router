// This aggregation happens on query time, so it automatically filters out the MID records
// that do not match the requirements below.
//
// Input Parameters:
//
// 1. Category
// 2. Country
// 3. Currency
// 4. MCC
// 5. Force 3DS
// 6. BIN numbers
// 7. Brand IDs
db.mids.aggregate([
	{
		$match: {
			// Verifies if the mid is blocked in CA
			"actions.blocked.countries": {$nin: ["CA"]}, // [] is acceptable
			// Verifies if the BIN number is blocked by the MID. If no BIN is passed, we consider it as
			// if the bin is not blocked in the particular mid.
			"actions.blocked.bins": {$nin: ["000000"]},
			"force3Ds": true, // default is false
			$or: [
				{"categories": {$in: ["2"]}},
				{"brand": {$in: []}},
				{"mcc": {$in: []}},
			],
		}
	},

	// Filter for enabled gateways only
	// Split the gateways in separate records
	// Filter out mids for EUR currency
	// Filter if lead count is less than Mid CAP value
	// Sort gateways based on lead count (best to worst)
	{$unwind: "$gateways"},
	{$sort: {"gateways.leads": 1}},
	{$match: {"gateways.currency": "EUR", "gateways.enabled": true, $expr: {$lt: ["$gateways.leads", "$cap"]}}},

	// Return only the best mid/gateway available
	{$limit: 1}
]).pretty()