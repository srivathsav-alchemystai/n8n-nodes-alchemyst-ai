import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class AlchemystAi implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Alchemyst AI',
		name: 'alchemystAi',
		icon: { light: 'file:logo.png', dark: 'file:logo.png' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Manage your context/memory with Alchemyst AI',
		defaults: {
			name: 'Alchemyst AI',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'alchemystAiApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://platform-backend.getalchemystai.com/api/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Context',
						value: 'context',
					},
				],
				default: 'context',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['context'],
					},
				},
				options: [
					{
						name: 'Add',
						value: 'add',
						action: 'Add context',
						description: 'Add context to Alchemyst AI',
						routing: {
							request: {
								method: 'POST',
								url: '/context/add',
							},
						},
					},
					{
						name: 'Delete',
						value: 'delete',
						action: 'Delete context',
						description: 'Delete context data from Alchemyst AI',
						routing: {
							request: {
								method: 'POST',
								url: '/context/delete',
							},
						},
					},
					{
						name: 'Search',
						value: 'search',
						action: 'Search context',
						description: 'Search context data in Alchemyst AI',
						routing: {
							request: {
								method: 'POST',
								url: '/context/search',
							},
						},
					},
				],
				default: 'add',
			},
			{
				displayName: 'Documents',
				name: 'documents',
				type: 'json',
				required: true,
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['add'],
					},
				},
				default: '[{"content": ""}]',
				description: 'Array of document objects with content and additional properties',
				routing: {
					send: {
						type: 'body',
						property: 'documents',
						value: '={{ typeof $parameter.documents === "string" ? JSON.parse($parameter.documents) : $parameter.documents }}',
					},
				},
			},
			{
				displayName: 'Source',
				name: 'source',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['add'],
					},
				},
				default: '',
				description: 'The source of the context',
				routing: {
					send: {
						type: 'body',
						property: 'source',
					},
				},
			},
			{
				displayName: 'Context Type',
				name: 'context_type',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['add'],
					},
				},
				default: 'resource',
				description: 'The type of context',
				routing: {
					send: {
						type: 'body',
						property: 'context_type',
					},
				},
			},
			{
				displayName: 'Scope',
				name: 'scope',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['add'],
					},
				},
				default: 'internal',
				description: 'The scope of the context',
				routing: {
					send: {
						type: 'body',
						property: 'scope',
					},
				},
			},
			{
				displayName: 'Metadata',
				name: 'metadata',
				type: 'json',
				required: true,
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['add'],
					},
				},
				default: '{}',
				description:
					'Metadata object with fileName, fileType, groupName, lastModified, fileSize ',
				routing: {
					send: {
						type: 'body',
						property: 'metadata',
						value: '={{ typeof $parameter.metadata === "string" ? JSON.parse($parameter.metadata) : $parameter.metadata }}',
					},
				},
			},
			// ------- Delete Context -------
			{
				displayName: 'Source',
				name: 'deleteSource',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['delete'],
					},
				},
				default: '',
				description: 'Source identifier for the context to delete',
				routing: {
					send: {
						type: 'body',
						property: 'source',
					},
				},
			},
			{
				displayName: 'User ID',
				name: 'deleteUserId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['delete'],
					},
				},
				default: '',
				description: 'Optional user ID',
				routing: {
					send: {
						type: 'body',
						property: 'user_id',
					},
				},
			},
			{
				displayName: 'Organization ID',
				name: 'deleteOrganizationId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['delete'],
					},
				},
				default: '',
				description: 'Optional organization ID',
				routing: {
					send: {
						type: 'body',
						property: 'organization_id',
					},
				},
			},
			{
				displayName: 'Delete by Document',
				name: 'deleteByDoc',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['delete'],
					},
				},
				default: true,
				description: 'Whether to delete by document',
				routing: {
					send: {
						type: 'body',
						property: 'by_doc',
					},
				},
			},
			{
				displayName: 'Delete by ID',
				name: 'deleteById',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['delete'],
					},
				},
				default: false,
				description: 'Whether to delete by ID',
				routing: {
					send: {
						type: 'body',
						property: 'by_id',
					},
				},
			},
			// ------- Search Context -------
			{
				displayName: 'Query',
				name: 'searchQuery',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['search'],
					},
				},
				default: '',
				description: 'Search query used to find context data',
				routing: {
					send: {
						type: 'body',
						property: 'query',
					},
				},
			},
			{
				displayName: 'Similarity Threshold',
				name: 'similarityThreshold',
				type: 'number',
				required: true,
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['search'],
					},
				},
				default: 0.8,
				description:
					'Maximum similarity threshold (must be >= minimum similarity threshold)',
				routing: {
					send: {
						type: 'body',
						property: 'similarity_threshold',
					},
				},
			},
			{
				displayName: 'Minimum Similarity Threshold',
				name: 'minimumSimilarityThreshold',
				type: 'number',
				required: true,
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['search'],
					},
				},
				default: 0.5,
				description: 'Minimum similarity threshold',
				routing: {
					send: {
						type: 'body',
						property: 'minimum_similarity_threshold',
					},
				},
			},
			{
				displayName: 'User ID',
				name: 'searchUserId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['search'],
					},
				},
				default: '',
				description: 'ID of the user making the request',
				routing: {
					send: {
						type: 'body',
						property: 'user_id',
					},
				},
			},
			{
				displayName: 'Scope',
				name: 'searchScope',
				type: 'options',
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['search'],
					},
				},
				options: [
					{
						name: 'Internal',
						value: 'internal',
					},
					{
						name: 'External',
						value: 'external',
					},
				],
				default: 'internal',
				description: 'Search scope',
				routing: {
					send: {
						type: 'body',
						property: 'scope',
					},
				},
			},
			{
				displayName: 'Metadata',
				name: 'searchMetadata',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['context'],
						operation: ['search'],
					},
				},
				default: '{}',
				description: 'Additional metadata for the search',
				routing: {
					send: {
						type: 'body',
						property: 'metadata',
						value: '={{ typeof $parameter.searchMetadata === "string" ? JSON.parse($parameter.searchMetadata) : $parameter.searchMetadata }}',
					},
				},
			},
		],
	};
}
