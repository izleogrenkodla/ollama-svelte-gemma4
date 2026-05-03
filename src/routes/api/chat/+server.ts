import { createOllama } from 'ai-sdk-ollama';
import { streamText, convertToModelMessages, tool, stepCountIs } from 'ai';
import { z } from 'zod';
import { readFile } from 'fs/promises';
import type { RequestHandler } from './$types';

const ollama = createOllama({
	baseURL: 'http://localhost:11434'
});

export const POST: RequestHandler = async ({ request }) => {
	const { messages } = await request.json();
	const modelMessages = await convertToModelMessages(messages);

	const result = streamText({
		model: ollama('gemma4:e4b'),
		messages: modelMessages,
		stopWhen: stepCountIs(3),
		tools: {
			readProjectFile: tool({
				description: 'Proje dizininden bir dosya okur.',
				inputSchema: z.object({
					path: z.string().describe('Dosya yolu, örn: package.json')
				}),
				execute: async ({ path }) => {
					try {
						const content = await readFile(path, 'utf-8');
						return { content: content.slice(0, 2000) };
					} catch (e) {
						console.error(e);
						return { error: 'Dosya okuma aracı hatası' };
					}
				}
			})
		}
	});

	return result.toUIMessageStreamResponse();
};
