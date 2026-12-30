import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Load backend/express/.env no matter which folder the server is started from.
const currentDir = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(currentDir, "..", ".env"), quiet: true });

const { default: app } = await import("./app.js");
const { env } = await import("./lib/env.js");

app.listen(env.PORT, () => {
  console.log(`Server running at http://localhost:${env.PORT}`);
});
