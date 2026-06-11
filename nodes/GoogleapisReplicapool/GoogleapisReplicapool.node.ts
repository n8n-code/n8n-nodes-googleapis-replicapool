import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { poolsDescription } from './resources/pools';
import { replicasDescription } from './resources/replicas';

export class GoogleapisReplicapool implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Replicapool',
		name: 'N8nDevGoogleapisReplicapool',
		icon: { light: 'file:./googleapis-replicapool.png', dark: 'file:./googleapis-replicapool.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Replica Pool API declaratively provisions and manages Google Compute Engine instance groups from a common template.',
		defaults: { name: 'Googleapis Replicapool' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisReplicapoolApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Pools",
					"value": "Pools",
					"description": ""
				},
				{
					"name": "Replicas",
					"value": "Replicas",
					"description": ""
				}
			],
			"default": ""
		},
		...poolsDescription,
		...replicasDescription
		],
	};
}
