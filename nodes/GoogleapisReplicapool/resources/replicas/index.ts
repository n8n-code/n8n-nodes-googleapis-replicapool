import type { INodeProperties } from 'n8n-workflow';

export const replicasDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					]
				}
			},
			"options": [
				{
					"name": "Replicapool Replicas List",
					"value": "Replicapool Replicas List",
					"action": "Replicapool Replicas List",
					"description": "Lists all replicas in a pool.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools/{{$parameter[\"poolName\"]}}/replicas"
						}
					}
				},
				{
					"name": "Replicapool Replicas Get",
					"value": "Replicapool Replicas Get",
					"action": "Replicapool Replicas Get",
					"description": "Gets information about a specific replica.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools/{{$parameter[\"poolName\"]}}/replicas/{{$parameter[\"replicaName\"]}}"
						}
					}
				},
				{
					"name": "Replicapool Replicas Delete",
					"value": "Replicapool Replicas Delete",
					"action": "Replicapool Replicas Delete",
					"description": "Deletes a replica from the pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools/{{$parameter[\"poolName\"]}}/replicas/{{$parameter[\"replicaName\"]}}"
						}
					}
				},
				{
					"name": "Replicapool Replicas Restart",
					"value": "Replicapool Replicas Restart",
					"action": "Replicapool Replicas Restart",
					"description": "Restarts a replica in a pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools/{{$parameter[\"poolName\"]}}/replicas/{{$parameter[\"replicaName\"]}}/restart"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{projectName}/zones/{zone}/pools/{poolName}/replicas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas List"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project ID for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas List"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone where the replica pool lives.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas List"
					]
				}
			}
		},
		{
			"displayName": "Pool Name",
			"name": "poolName",
			"required": true,
			"description": "The replica pool name for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas List"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Maximum count of results to be returned. Acceptable values are 0 to 100, inclusive. (Default: 50)",
			"default": 500,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Set this to the nextPageToken value returned by a previous list request to obtain the next page of results from the previous list request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas List"
					]
				}
			}
		},
		{
			"displayName": "GET /{projectName}/zones/{zone}/pools/{poolName}/replicas/{replicaName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Get"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project ID for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Get"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone where the replica lives.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Get"
					]
				}
			}
		},
		{
			"displayName": "Pool Name",
			"name": "poolName",
			"required": true,
			"description": "The replica pool name for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Get"
					]
				}
			}
		},
		{
			"displayName": "Replica Name",
			"name": "replicaName",
			"required": true,
			"description": "The name of the replica for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Get"
					]
				}
			}
		},
		{
			"displayName": "POST /{projectName}/zones/{zone}/pools/{poolName}/replicas/{replicaName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Delete"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project ID for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Delete"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone where the replica lives.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Delete"
					]
				}
			}
		},
		{
			"displayName": "Pool Name",
			"name": "poolName",
			"required": true,
			"description": "The replica pool name for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Delete"
					]
				}
			}
		},
		{
			"displayName": "Replica Name",
			"name": "replicaName",
			"required": true,
			"description": "The name of the replica for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Delete"
					]
				}
			}
		},
		{
			"displayName": "Abandon Instance",
			"name": "abandonInstance",
			"type": "boolean",
			"default": true,
			"description": "Whether the instance resource represented by this replica should be deleted or abandoned. If abandoned, the replica will be deleted but the virtual machine instance will remain. By default, this is set to false and the instance will be deleted along with the replica.",
			"routing": {
				"send": {
					"property": "abandonInstance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /{projectName}/zones/{zone}/pools/{poolName}/replicas/{replicaName}/restart",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Restart"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project ID for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Restart"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone where the replica lives.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Restart"
					]
				}
			}
		},
		{
			"displayName": "Pool Name",
			"name": "poolName",
			"required": true,
			"description": "The replica pool name for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Restart"
					]
				}
			}
		},
		{
			"displayName": "Replica Name",
			"name": "replicaName",
			"required": true,
			"description": "The name of the replica for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Replicas"
					],
					"operation": [
						"Replicapool Replicas Restart"
					]
				}
			}
		},
];
