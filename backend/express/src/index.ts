import "dotenv/config";
import app from "./app.js";
import { env } from "./lib/env.js";

app.listen(env.PORT, () => {
  console.log(`Server running at http://localhost:${env.PORT}`);
});
