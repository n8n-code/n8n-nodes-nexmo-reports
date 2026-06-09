import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "List Reports",
					"value": "List Reports",
					"action": "List reports",
					"description": "List reports created by the specified account based on filtered provided.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/reports"
						}
					}
				},
				{
					"name": "Create Async Report",
					"value": "Create Async Report",
					"action": "Create an asynchronous report",
					"description": "Request a report on your account activity",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/reports"
						}
					}
				},
				{
					"name": "Get Records",
					"value": "Get Records",
					"action": "Load records synchronously",
					"description": "Fetch usage data synchronously",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/reports/records"
						}
					}
				},
				{
					"name": "Cancel Report",
					"value": "Cancel Report",
					"action": "Cancel the execution of a report",
					"description": "Cancel the execution of a pending or processing report.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/reports/{{$parameter[\"report_id\"]}}"
						}
					}
				},
				{
					"name": "Get Report",
					"value": "Get Report",
					"action": "Get status of report",
					"description": "Retrieve status and metadata about a requested report.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/reports/{{$parameter[\"report_id\"]}}"
						}
					}
				},
				{
					"name": "Download Report",
					"value": "Download Report",
					"action": "Get report data",
					"description": "Download a zipped archive of the rendered report. The file is available for download for 72 hours.<br> The zip file will be named `<PRODUCT>_<REPORT_ID>.zip`<br> The csv file in the zip archive will be named as `report_<PRODUCT>_<ACCOUNT_ID>_<DATE>.csv` the date will be formatted as `yyyyMMdd`.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/media/{{$parameter[\"file_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/reports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reports"
					]
				}
			}
		},
		{
			"displayName": "Account Id",
			"name": "account_id",
			"required": true,
			"description": "The account for which the list of reports will be queried.",
			"default": "abcd1234",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "account_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reports"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"required": true,
			"description": "A comma-separated list of report status values. Reports with any of the statuses specified are returned. The values in the comma-seperated list specified for `status` can be any of `PENDING`, `PROCESSING`, `SUCCESS`, `ABORTED`, `FAILED`, `TRUNCATED`.",
			"default": "SUCCESS, FAILED",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reports"
					]
				}
			}
		},
		{
			"displayName": "Date From",
			"name": "date_from",
			"description": "ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date from which the list of reports will be queried. Format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`.",
			"default": "2019-06-28T00:00:00-00:00",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reports"
					]
				}
			}
		},
		{
			"displayName": "Date To",
			"name": "date_to",
			"description": "ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date until which the list of reports will be queried. Format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`.",
			"default": "2019-06-28T23:59:59-00:00",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reports"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reports"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/reports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Async Report"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/reports<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Async Report"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Async Report"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/reports/records",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Account Id",
			"name": "account_id",
			"required": true,
			"description": "The account for which the list of reports will be queried.",
			"default": "abcd1234",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "account_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Product",
			"name": "product",
			"required": true,
			"description": "The product to return records for",
			"default": "SMS",
			"type": "options",
			"options": [
				{
					"name": "SMS",
					"value": "SMS"
				},
				{
					"name": "VOICE CALL",
					"value": "VOICE-CALL"
				},
				{
					"name": "VOICE FAILED",
					"value": "VOICE-FAILED"
				},
				{
					"name": "IN APP VOICE",
					"value": "IN-APP-VOICE"
				},
				{
					"name": "WEBSOCKET CALL",
					"value": "WEBSOCKET-CALL"
				},
				{
					"name": "VERIFY API",
					"value": "VERIFY-API"
				},
				{
					"name": "NUMBER INSIGHT",
					"value": "NUMBER-INSIGHT"
				},
				{
					"name": "MESSAGES",
					"value": "MESSAGES"
				},
				{
					"name": "ASR",
					"value": "ASR"
				},
				{
					"name": "CONVERSATIONS",
					"value": "CONVERSATIONS"
				},
				{
					"name": "REPORTS USAGE",
					"value": "REPORTS-USAGE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "product",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Direction",
			"name": "direction",
			"description": "Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.",
			"default": "inbound",
			"type": "options",
			"options": [
				{
					"name": "Inbound",
					"value": "inbound"
				},
				{
					"name": "Outbound",
					"value": "outbound"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "direction",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"description": "The UUID of the message or call to be searched for. You can specify a comma-separated list of UUIDs. If UUIDs are not found they are listed in the response in the `ids_not_found` field.\n\nIf you specify `id`, you must not specify `status`, `date_start` or `date_end`.\n",
			"default": "aaaaaaaa-bbbb-cccc-dddd-0123456789ab",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Date Start",
			"name": "date_start",
			"description": "ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when reports should begin. \n\nIt filters on the time the API call was received by Vonage and corresponds to the field `date_received` (`date_start` for Voice) in the report file. It is inclusive, i.e. the provided value is less than or equal to the value in the field `date_received` (`date_start` for Voice) in the CDR.\n\nIf you provide this, you must provide `date_end` and must not provide `id`.\n",
			"default": "2017-12-01T00:00:00+0000",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Date End",
			"name": "date_end",
			"description": "**Must be no more than 24 hours later than `date_start`**\n\nISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when report should end.\n\nIt is exclusive, i.e. the provided value is strictly greater than the value in the field `date_received` in the CDR.\n\nIf you provide this, you must provide `date_start` and must not provide `id`.\n",
			"default": "2018-01-01T00:00:00+0000",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Include Message",
			"name": "include_message",
			"description": "Include the message contents in the records. Only applicable for use with products `SMS` and `MESSAGES`, where it is optional.",
			"default": true,
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "include_message",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Show Concatenated",
			"name": "show_concatenated",
			"description": "Indicates whether the SMS was split up into multiple parts (due to its length).",
			"default": false,
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "show_concatenated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "The SMS status to search for. Optional where product is `SMS`.",
			"default": "delivered",
			"type": "options",
			"options": [
				{
					"name": "Delivered",
					"value": "delivered"
				},
				{
					"name": "Expired",
					"value": "expired"
				},
				{
					"name": "Failed",
					"value": "failed"
				},
				{
					"name": "Rejected",
					"value": "rejected"
				},
				{
					"name": "Accepted",
					"value": "accepted"
				},
				{
					"name": "Buffered",
					"value": "buffered"
				},
				{
					"name": "Unknown",
					"value": "unknown"
				},
				{
					"name": "Deleted",
					"value": "deleted"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Records"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/reports/{report_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Report"
					]
				}
			}
		},
		{
			"displayName": "Report Id",
			"name": "report_id",
			"required": true,
			"description": "UUID of the report",
			"default": "aaaaaaaa-bbbb-cccc-dddd-0123456789ab",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Report"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Report"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/reports/{report_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Report"
					]
				}
			}
		},
		{
			"displayName": "Report Id",
			"name": "report_id",
			"required": true,
			"description": "UUID of the report request (`request_id` in response).",
			"default": "aaaaaaaa-bbbb-cccc-dddd-0123456789ab",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Report"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Report"
					]
				}
			}
		},
		{
			"displayName": "GET /v3/media/{file_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Download Report"
					]
				}
			}
		},
		{
			"displayName": "File Id",
			"name": "file_id",
			"required": true,
			"description": "UUID of the file.",
			"default": "aaaaaaaa-bbbb-cccc-dddd-0123456789ab",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Download Report"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Download Report"
					]
				}
			}
		},
];
