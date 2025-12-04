import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class AlchemystAiApi implements ICredentialType {
	name = 'alchemystAiApi';

	displayName = 'Alchemyst Ai API';

	// Link to your community node's README
	documentationUrl = 'https://docs.getalchemystai.com/';

	properties: INodeProperties[] = [
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://platform-backend.getalchemystai.com/api/v1',
		},
	};
}
