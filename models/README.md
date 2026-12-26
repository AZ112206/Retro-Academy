# Models

Drop the GGUF model file here to run the embedded local AI engine:

  models/qwen3.5-4b-q4_k_m.gguf

You can also point at a file anywhere on disk with the environment variable:

  LOCAL_MODEL_PATH=/path/to/qwen3.5-4b-q4_k_m.gguf npm run electron:dev

If the file is missing, the app still launches and the status pill shows
`FALLBACK: Model file not found at <path>`.