<script lang="ts">
	import { Chat } from '@ai-sdk/svelte';

	const chat = new Chat({});

	// const chat = new Chat({
	// 	transport: new DefaultChatTransport({
	// 		api: '/api/chat'
	// 	})
	// });

	let input = $state('');

	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (!input.trim()) return;
		await chat.sendMessage({ text: input });
		input = '';
	}
</script>

<main class="mx-auto flex h-dvh w-full max-w-lg flex-col px-4 pt-12 pb-24 md:px-0">
	<h1 class="text-center text-xl font-semibold">Svelte / Ollama / Gemma4 - Chat</h1>

	{#if chat.error}
		<div class="mb-4 text-red-500">{chat.error?.message}</div>
	{/if}

	{#each chat.messages as message (message.id)}
		<div class="mb-4">
			<div class="my-6 min-h-0 flex-1 overflow-y-auto">
				<div class="font-semibold">{message.role === 'user' ? 'You:' : 'Gemma:'}</div>
				{#each message.parts as part, index (index)}
					{#if part.type === 'text'}{part.text}{/if}
				{/each}
			</div>
		</div>
	{/each}

	{#if chat.status === 'submitted' || chat.status === 'streaming'}
		<div class="mb-4">
			<div class="flex items-center gap-2">
				<div class="h-4 w-4 animate-spin rounded-full border-b-2 border-blue-400"></div>
			</div>
		</div>
	{/if}

	<form
		class="fixed right-0 bottom-0 left-0 mx-auto w-full max-w-md border-t border-zinc-200 bg-zinc-100 px-4 py-6 shadow-lg"
		onsubmit={handleSubmit}
	>
		<div class="flex gap-3">
			<input
				class="flex-1 rounded border border-zinc-300 p-2 shadow-xl"
				placeholder="Bir şey sor..."
				bind:value={input}
			/>

			{#if chat.status === 'submitted' || chat.status === 'streaming'}
				<button
					onclick={chat.stop}
					class="rounded bg-red-500 px-4 py-2 text-white transition-colors hover:bg-red-600"
				>
					Dur
				</button>
			{:else}
				<button
					type="submit"
					class="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
					disabled={chat.status !== 'ready'}
				>
					Gönder
				</button>
			{/if}
		</div>
	</form>
</main>
