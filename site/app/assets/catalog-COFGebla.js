var e=`// The catalog service owns the tools: what the library has and whether each is on the shelf.

const CATALOG_URL = process.env.CATALOG_URL ?? 'http://catalog:8000';

export interface Tool {
  id: string;
  name: string;
  category: string;
  available: boolean;
}

export async function listTools(category?: string): Promise<Tool[]> {
  const query = new URLSearchParams(category ? { category } : {});
  const res = await fetch(\`\${CATALOG_URL}/tools?\${query}\`);
  if (!res.ok) throw new Error(\`catalog answered \${res.status}\`);
  return (await res.json()) as Tool[];
}

export async function getTool(id: string): Promise<Tool | undefined> {
  const res = await fetch(\`\${CATALOG_URL}/tools/\${encodeURIComponent(id)}\`);
  if (res.status === 404) return undefined;
  if (!res.ok) throw new Error(\`catalog answered \${res.status}\`);
  return (await res.json()) as Tool;
}

export async function addTool(tool: Omit<Tool, 'id' | 'available'>): Promise<Tool> {
  const res = await fetch(\`\${CATALOG_URL}/tools\`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(tool),
  });
  if (!res.ok) throw new Error(\`catalog answered \${res.status}\`);
  return (await res.json()) as Tool;
}
`;export{e as default};