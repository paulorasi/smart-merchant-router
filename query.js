// Delete all records in mids collection
db.mids.remove({});

// Load fixtures
db.mids.insert([
	{
		"mid": 8635,
		"brand": 12039,
		"mcc": 2938,
		"leads": 100,
		"cap": 120,
		"categories": [9, 2, 6, 1],
		"actions": {
			"blocked": {
				"bins": [123456, 938475],
				"countries": ["DE", "FI", "FL", "DK"]
			},
			"force3Ds": {
				"bins": [475787],
				"countries": ["IT"]
			}
		},
		"gateways": [
			{
				"currency": "USD",
				"leads": 87,
				"has3Ds": false,
				"enabled": true,
				"domain": "mybrand.com"
			},
			{
				"currency": "USD",
				"leads": 32,
				"has3Ds": true,
				"enabled": true,
				"domain": "mybrand2.com"
			},
			{
				"currency": "EUR",
				"leads": 13,
				"enabled": true,
				"has3Ds": true,
				"domain": "musixco1.com"
			},
			{
				"currency": "EUR",
				"leads": 76,
				"enabled": true,
				"has3Ds": false,
				"domain": "musixco2.com"
			},
			{
				"currency": "CAD",
				"leads": 12,
				"enabled": false,
				"has3Ds": false,
				"domain": "musixco4.com"
			},
			{
				"currency": "CAD",
				"leads": 35,
				"enabled": true,
				"has3Ds": false,
				"domain": "musixco5.com"
			}
		]
	},
	{
		"mid": 863,
		"brand": 8749,
		"mcc": 89,
		"leads": 100,
		"cap": 120,
		"categories": [2, 6, 3],
		"actions": {
			"blocked": {
				"bins": [764832],
				"countries": ["CA", "JP"]
			},
			"force3Ds": {
				"bins": [923874, 473912],
				"countries": ["IT", "FR", "DE", "DK"]
			}
		},
		"gateways": [
			{
				"currency": "USD",
				"leads": 52,
				"has3Ds": false,
				"enabled": true,
				"domain": "mybrand12.com"
			},
			{
				"currency": "EUR",
				"leads": 44,
				"enabled": true,
				"has3Ds": true,
				"domain": "musixco14.com"
			},
			{
				"currency": "EUR",
				"leads": 67,
				"enabled": true,
				"has3Ds": false,
				"domain": "musixco23.com"
			},
			{
				"currency": "DKK",
				"leads": 3,
				"enabled": true,
				"has3Ds": true,
				"domain": "musixco31.com"
			},
			{
				"currency": "DKK",
				"leads": 107,
				"enabled": true,
				"has3Ds": true,
				"domain": "musixco32.com"
			},
		]
	},
	{
		"mid": 1298,
		"brand": 876,
		"mcc": 192,
		"categories": [9, 2, 6, 4],
		"leads": 87,
		"cap": 120,
		"actions": {
			"blocked": {
				"bins": [837492],
				"countries": ["US"]
			},
			"force3Ds": {
				"bins": [987673],
				"countries": []
			}
		},
		"gateways": [
			{
				"currency": "DKK",
				"leads": 10,
				"enabled": true,
				"has3Ds": false,
				"domain": "mybrand.com"
			},
			{
				"currency": "DKK",
				"leads": 55,
				"enabled": true,
				"has3Ds": true,
				"domain": "mybrand2.com"
			},
			{
				"currency": "EUR",
				"leads": 77,
				"enabled": true,
				"has3Ds": true,
				"domain": "musixco1.com"
			},
			{
				"currency": "EUR",
				"leads": 42,
				"enabled": true,
				"has3Ds": false,
				"domain": "musixco2.com"
			}
		]
	},
	{
		"mid": 145,
		"brand": 645,
		"mcc": 87,
		"categories": [6, 5],
		"leads": 87,
		"cap": 120,
		"actions": {
			"blocked": {
				"bins": [837492],
				"countries": ["US"]
			},
			"force3Ds": {
				"bins": [987673],
				"countries": []
			}
		},
		"gateways": [
			{
				"currency": "DKK",
				"leads": 53,
				"enabled": true,
				"has3Ds": true,
				"domain": "mybrand8.com"
			},
			{
				"currency": "JPY",
				"leads": 55,
				"enabled": true,
				"has3Ds": true,
				"domain": "mybrand2.com"
			},
			{
				"currency": "EUR",
				"leads": 77,
				"enabled": true,
				"has3Ds": true,
				"domain": "musixco1.com"
			},
			{
				"currency": "EUR",
				"leads": 42,
				"enabled": true,
				"has3Ds": false,
				"domain": "musixco2.com"
			}
		]
	}
]);

// This aggregation happens on query time, so it automatically filters out the MID records
// that do not match the requirements below.
//
// Input Parameters:
//
// 1. Category /
// 2. Country /
// 3. Currency /
// 4. MCC /
// 5. Force 3DS
// 6. BIN numbers /
// 7. Brand IDs /
// 8. Has 3DS /


// Test Scenarios:
// 1) http://localhost/api/v1/advisor1?country=CA&currency=EUR&brand=876,12039&has_3ds=true - Should return one gateway
// 2) http://localhost/api/v1/advisor1?country=US&currency=USD&category=2 - Should return one gateway
// 3) http://localhost/api/v1/advisor1?country=US&currency=USD&brands=12039 - Should return one gateway
// 4) http://localhost/api/v1/advisor1?country=FR&currency=EUR&category=2&bin_number=471787 - Should return one result
// 5) http://localhost/api/v1/advisor1?country=FR&currency=EUR&category=9&bin_number=471787&has_3ds=true - Should return one result
// 6) http://localhost/api/v1/advisor1?country=IT&currency=EUR&category=6 - Should return one result
// 7) http://localhost/api/v1/advisor1?country=IT&currency=EUR&category=2&force_3ds=true&bin_number=987673 - Should return one result
// 8) http://localhost/api/v1/advisor1?country=IT&currency=EUR&brand=8749&force_3ds=true&has_3ds=true&bin_number=987673 - Should return one result
// 9) http://localhost/api/v1/advisor1?country=IT&currency=EUR&brand=8749,12039&force_3ds=true&has_3ds=true&bin_number=987673 - Should return one result
// 10) http://localhost/api/v1/advisor1?country=DK&currency=DKK&category=2&force_3ds=true&has_3ds=true - Should return one result
db.mids.aggregate([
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
				$nin: ["FR"] // [] is acceptable
			},
			"actions.blocked.bins": {
				$nin: [987473] // [] is acceptable
			},
			$or: [
				{
					"categories": {
						$in: [9]
					}
				},
				{
					"brand": {
						$in: []
					}
				},
				{
					"mcc": {
						$in: []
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
									987473,
									"$actions.force3Ds.bins"
								]
							},
							{
								$in: [
									"FR",
									"$actions.force3Ds.countries"
								]
							},
							{
								$eq: [
									false, // has_3ds=true input parameter value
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
			"gateways.currency": "EUR",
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
]).pretty();