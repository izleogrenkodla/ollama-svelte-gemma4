## To run this project.

- Make sure you installed the Ollama and it is running.

- Clone this repository and then;

```bash
bun install

bun run dev
```

## API calls to Ollama

```bash
curl --request GET \
  --url http://localhost:11434/v1/models \
  --header 'content-type: application/json'
```

```bash
curl --request POST \
  --url http://localhost:11434/v1/chat/completions \
  --header 'content-type: application/json' \
  --data '{
  "model": "gemma4:e2b",
  "messages": [
    {
      "role": "system",
      "content": "You are a helpful assistant and always answer with max 3 sentences."
    },
    {
      "role": "user",
      "content": "Hi there, how can you help me?"
    }
  ]
}'
```
