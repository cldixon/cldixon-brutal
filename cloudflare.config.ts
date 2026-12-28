import { defineBrutal } from "@brutal-ai/server/config";

// Your settings are in brutal.config.json, which `bun run setup` writes.
export default defineBrutal({ dir: import.meta.dirname });
