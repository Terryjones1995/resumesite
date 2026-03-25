import { getDb } from "./index";
import { contactSubmissions } from "./schema";

export async function seed() {
  const db = getDb();

  // Ensure tables exist and are clean
  await db.delete(contactSubmissions);

  console.log("Database ready — contact submissions table cleared.");
}
