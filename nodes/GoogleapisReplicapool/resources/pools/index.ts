import type { INodeProperties } from 'n8n-workflow';

export const poolsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					]
				}
			},
			"options": [
				{
					"name": "Replicapool Pools List",
					"value": "Replicapool Pools List",
					"action": "Replicapool Pools List",
					"description": "List all replica pools.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools"
						}
					}
				},
				{
					"name": "Replicapool Pools Insert",
					"value": "Replicapool Pools Insert",
					"action": "Replicapool Pools Insert",
					"description": "Inserts a new replica pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools"
						}
					}
				},
				{
					"name": "Replicapool Pools Get",
					"value": "Replicapool Pools Get",
					"action": "Replicapool Pools Get",
					"description": "Gets information about a single replica pool.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools/{{$parameter[\"poolName\"]}}"
						}
					}
				},
				{
					"name": "Replicapool Pools Delete",
					"value": "Replicapool Pools Delete",
					"action": "Replicapool Pools Delete",
					"description": "Deletes a replica pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools/{{$parameter[\"poolName\"]}}"
						}
					}
				},
				{
					"name": "Replicapool Pools Resize",
					"value": "Replicapool Pools Resize",
					"action": "Replicapool Pools Resize",
					"description": "Resize a pool. This is an asynchronous operation, and multiple overlapping resize requests can be made. Replica Pools will use the information from the last resize request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools/{{$parameter[\"poolName\"]}}/resize"
						}
					}
				},
				{
					"name": "Replicapool Pools Updatetemplate",
					"value": "Replicapool Pools Updatetemplate",
					"action": "Replicapool Pools Updatetemplate",
					"description": "Update the template used by the pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"projectName\"]}}/zones/{{$parameter[\"zone\"]}}/pools/{{$parameter[\"poolName\"]}}/updateTemplate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{projectName}/zones/{zone}/pools",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools List"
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
						"Pools"
					],
					"operation": [
						"Replicapool Pools List"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools List"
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
						"Pools"
					],
					"operation": [
						"Replicapool Pools List"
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
						"Pools"
					],
					"operation": [
						"Replicapool Pools List"
					]
				}
			}
		},
		{
			"displayName": "POST /{projectName}/zones/{zone}/pools",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project ID for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Auto Restart",
			"name": "autoRestart",
			"type": "boolean",
			"default": true,
			"description": "Whether replicas in this pool should be restarted if they experience a failure. The default value is true.",
			"routing": {
				"send": {
					"property": "autoRestart",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Base Instance Name",
			"name": "baseInstanceName",
			"type": "string",
			"default": "",
			"description": "The base instance name to use for the replicas in this pool. This must match the regex [a-z]([-a-z0-9]*[a-z0-9])?. If specified, the instances in this replica pool will be named in the format <base-instance-name>-<ID>. The <ID> postfix will be a four character alphanumeric identifier generated by the service.\n\nIf this is not specified by the user, a random base instance name is generated by the service.",
			"routing": {
				"send": {
					"property": "baseInstanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Current Num Replicas",
			"name": "currentNumReplicas",
			"type": "number",
			"default": 0,
			"description": "[Output Only] The current number of replicas in the pool.",
			"routing": {
				"send": {
					"property": "currentNumReplicas",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "An optional description of the replica pool.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Health Checks",
			"name": "healthChecks",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Deprecated. Please use template[].healthChecks instead.",
			"routing": {
				"send": {
					"property": "healthChecks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Initial Num Replicas",
			"name": "initialNumReplicas",
			"type": "number",
			"default": 0,
			"description": "The initial number of replicas this pool should have. You must provide a value greater than or equal to 0.",
			"routing": {
				"send": {
					"property": "initialNumReplicas",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of labels to attach to this replica pool and all created virtual machines in this replica pool.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the replica pool. Must follow the regex [a-z]([-a-z0-9]*[a-z0-9])? and be 1-28 characters long.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Num Replicas",
			"name": "numReplicas",
			"type": "number",
			"default": 0,
			"description": "Deprecated! Use initial_num_replicas instead.",
			"routing": {
				"send": {
					"property": "numReplicas",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Resource Views",
			"name": "resourceViews",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of resource views that should be updated with all the replicas that are managed by this pool.",
			"routing": {
				"send": {
					"property": "resourceViews",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Self Link",
			"name": "selfLink",
			"type": "string",
			"default": "",
			"description": "[Output Only] A self-link to the replica pool.",
			"routing": {
				"send": {
					"property": "selfLink",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Target Pool",
			"name": "targetPool",
			"type": "string",
			"default": "",
			"description": "Deprecated, please use target_pools instead.",
			"routing": {
				"send": {
					"property": "targetPool",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Target Pools",
			"name": "targetPools",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of target pools to update with the replicas that are managed by this pool. If specified, the replicas in this replica pool will be added to the specified target pools for load balancing purposes. The replica pool must live in the same region as the specified target pools. These values must be the target pool resource names, and not fully qualified URLs.",
			"routing": {
				"send": {
					"property": "targetPools",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Template",
			"name": "template",
			"type": "json",
			"default": "{\n  \"action\": {\n    \"commands\": [\n      null\n    ],\n    \"envVariables\": [\n      {}\n    ]\n  },\n  \"healthChecks\": [\n    {}\n  ],\n  \"vmParams\": {\n    \"disksToAttach\": [\n      {\n        \"attachment\": {}\n      }\n    ],\n    \"disksToCreate\": [\n      {\n        \"attachment\": {},\n        \"initializeParams\": {}\n      }\n    ],\n    \"metadata\": {\n      \"items\": [\n        {}\n      ]\n    },\n    \"networkInterfaces\": [\n      {\n        \"accessConfigs\": [\n          {}\n        ]\n      }\n    ],\n    \"serviceAccounts\": [\n      {\n        \"scopes\": [\n          null\n        ]\n      }\n    ],\n    \"tags\": {\n      \"items\": [\n        null\n      ]\n    }\n  }\n}",
			"description": "The template used for creating replicas in the pool.",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
			"description": "Deprecated! Do not set.",
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Insert"
					]
				}
			}
		},
		{
			"displayName": "GET /{projectName}/zones/{zone}/pools/{poolName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Get"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project ID for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Get"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Get"
					]
				}
			}
		},
		{
			"displayName": "Pool Name",
			"name": "poolName",
			"required": true,
			"description": "The name of the replica pool for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Get"
					]
				}
			}
		},
		{
			"displayName": "POST /{projectName}/zones/{zone}/pools/{poolName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Delete"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project ID for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Delete"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Delete"
					]
				}
			}
		},
		{
			"displayName": "Pool Name",
			"name": "poolName",
			"required": true,
			"description": "The name of the replica pool for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Delete"
					]
				}
			}
		},
		{
			"displayName": "Abandon Instances",
			"name": "abandonInstances",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "If there are instances you would like to keep, you can specify them here. These instances won't be deleted, but the associated replica objects will be removed.",
			"routing": {
				"send": {
					"property": "abandonInstances",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /{projectName}/zones/{zone}/pools/{poolName}/resize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Resize"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project ID for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Resize"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Resize"
					]
				}
			}
		},
		{
			"displayName": "Pool Name",
			"name": "poolName",
			"required": true,
			"description": "The name of the replica pool for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Resize"
					]
				}
			}
		},
		{
			"displayName": "Num Replicas",
			"name": "numReplicas",
			"description": "The desired number of replicas to resize to. If this number is larger than the existing number of replicas, new replicas will be added. If the number is smaller, then existing replicas will be deleted.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "numReplicas",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Resize"
					]
				}
			}
		},
		{
			"displayName": "POST /{projectName}/zones/{zone}/pools/{poolName}/updateTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Updatetemplate"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project ID for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Updatetemplate"
					]
				}
			}
		},
		{
			"displayName": "Zone",
			"name": "zone",
			"required": true,
			"description": "The zone for this replica pool.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Updatetemplate"
					]
				}
			}
		},
		{
			"displayName": "Pool Name",
			"name": "poolName",
			"required": true,
			"description": "The name of the replica pool for this request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Updatetemplate"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"type": "json",
			"default": "{\n  \"commands\": [\n    null\n  ],\n  \"envVariables\": [\n    {}\n  ]\n}",
			"description": "An action that gets executed during initialization of the replicas.",
			"routing": {
				"send": {
					"property": "action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Updatetemplate"
					]
				}
			}
		},
		{
			"displayName": "Health Checks",
			"name": "healthChecks",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of HTTP Health Checks to configure for this replica pool and all virtual machines in this replica pool.",
			"routing": {
				"send": {
					"property": "healthChecks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Updatetemplate"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"type": "string",
			"default": "",
			"description": "A free-form string describing the version of this template. You can provide any versioning string you would like. For example, version1 or template-v1.",
			"routing": {
				"send": {
					"property": "version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Updatetemplate"
					]
				}
			}
		},
		{
			"displayName": "Vm Params",
			"name": "vmParams",
			"type": "json",
			"default": "{\n  \"disksToAttach\": [\n    {\n      \"attachment\": {}\n    }\n  ],\n  \"disksToCreate\": [\n    {\n      \"attachment\": {},\n      \"initializeParams\": {}\n    }\n  ],\n  \"metadata\": {\n    \"items\": [\n      {}\n    ]\n  },\n  \"networkInterfaces\": [\n    {\n      \"accessConfigs\": [\n        {}\n      ]\n    }\n  ],\n  \"serviceAccounts\": [\n    {\n      \"scopes\": [\n        null\n      ]\n    }\n  ],\n  \"tags\": {\n    \"items\": [\n      null\n    ]\n  }\n}",
			"description": "Parameters for creating a Compute Engine Instance resource. Most fields are identical to the corresponding Compute Engine resource.",
			"routing": {
				"send": {
					"property": "vmParams",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Replicapool Pools Updatetemplate"
					]
				}
			}
		},
];
