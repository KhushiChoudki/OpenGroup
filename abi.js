const CONTRACT_ADDRESS = "0x3C1f03C94d34D39c75aBABef04205E31aB565254";

const CONTRACT_ABI = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [],
		"name": "AccessControlBadConfirmation",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"internalType": "bytes32",
				"name": "neededRole",
				"type": "bytes32"
			}
		],
		"name": "AccessControlUnauthorizedAccount",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "vendor",
				"type": "address"
			}
		],
		"name": "assignVendor",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "exportedBy",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "exportTimestamp",
				"type": "uint256"
			}
		],
		"name": "AuditExported",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			}
		],
		"name": "emitAuditRecord",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "grantRole",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "resolutionHash",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "slaBreached",
				"type": "bool"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "resolvedAt",
				"type": "uint256"
			}
		],
		"name": "IncidentResolved",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "enum IncidentRegistry.IncidentType",
				"name": "incidentType",
				"type": "uint8"
			},
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "severity",
				"type": "uint8"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "gpsCoords",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "photoHash",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"name": "IncidentStamped",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "resolutionHash",
				"type": "string"
			},
			{
				"internalType": "bool",
				"name": "healthAdvisoryLifted",
				"type": "bool"
			}
		],
		"name": "markResolved",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "callerConfirmation",
				"type": "address"
			}
		],
		"name": "renounceRole",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "revokeRole",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "previousAdminRole",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "newAdminRole",
				"type": "bytes32"
			}
		],
		"name": "RoleAdminChanged",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "sender",
				"type": "address"
			}
		],
		"name": "RoleGranted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "sender",
				"type": "address"
			}
		],
		"name": "RoleRevoked",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "gpsCoords",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "photoHash",
				"type": "string"
			},
			{
				"internalType": "enum IncidentRegistry.IncidentType",
				"name": "incidentType",
				"type": "uint8"
			},
			{
				"internalType": "uint8",
				"name": "severity",
				"type": "uint8"
			},
			{
				"internalType": "bool",
				"name": "isHealthRisk",
				"type": "bool"
			},
			{
				"internalType": "address",
				"name": "reporter",
				"type": "address"
			}
		],
		"name": "stampIncident",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "vendor",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "slaDeadline",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "enum IncidentRegistry.IncidentType",
				"name": "incidentType",
				"type": "uint8"
			}
		],
		"name": "VendorAssigned",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "AUDITOR_ROLE",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "DEFAULT_ADMIN_ROLE",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			}
		],
		"name": "getIncident",
		"outputs": [
			{
				"components": [
					{
						"internalType": "string",
						"name": "incidentId",
						"type": "string"
					},
					{
						"internalType": "address",
						"name": "reporter",
						"type": "address"
					},
					{
						"internalType": "string",
						"name": "gpsCoords",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "photoHash",
						"type": "string"
					},
					{
						"internalType": "enum IncidentRegistry.IncidentType",
						"name": "incidentType",
						"type": "uint8"
					},
					{
						"internalType": "uint8",
						"name": "severity",
						"type": "uint8"
					},
					{
						"internalType": "bool",
						"name": "isHealthRisk",
						"type": "bool"
					},
					{
						"internalType": "uint256",
						"name": "stampedAt",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "slaDeadline",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "vendorAddress",
						"type": "address"
					},
					{
						"internalType": "enum IncidentRegistry.IncidentStatus",
						"name": "status",
						"type": "uint8"
					},
					{
						"internalType": "string",
						"name": "resolutionHash",
						"type": "string"
					},
					{
						"internalType": "bool",
						"name": "slaBreached",
						"type": "bool"
					},
					{
						"internalType": "bool",
						"name": "healthAdvisoryLifted",
						"type": "bool"
					},
					{
						"internalType": "uint256",
						"name": "resolvedAt",
						"type": "uint256"
					}
				],
				"internalType": "struct IncidentRegistry.Incident",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			}
		],
		"name": "getRoleAdmin",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "hasRole",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "incidentId",
				"type": "string"
			}
		],
		"name": "isSlaBreached",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "RESOLVER_ROLE",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "SLA_SEWAGE",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "SLA_WATERLOGGING",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "STAMPER_ROLE",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes4",
				"name": "interfaceId",
				"type": "bytes4"
			}
		],
		"name": "supportsInterface",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];
