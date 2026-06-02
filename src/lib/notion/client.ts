import { Client } from "@notionhq/client";

let client: Client | null = null;

export function getNotionClient(): Client | null {
  const apiKey = process.env.NOTION_API_KEY;
  if (!apiKey) return null;
  if (!client) {
    client = new Client({ auth: apiKey });
  }
  return client;
}

export function isNotionConfigured(): boolean {
  return Boolean(process.env.NOTION_API_KEY);
}
