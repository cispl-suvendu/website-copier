type Client = ReadableStreamDefaultController;

let clients: Client[] = [];

export function addClient(client: Client) {
  clients.push(client);
}

export function removeClient(client: Client) {
  clients = clients.filter(c => c !== client);
}

export function log(message: string) {
  const payload = `data: ${JSON.stringify({
    message,
    time: new Date().toISOString(),
  })}\n\n`;

  clients.forEach(client => {
    try {
      client.enqueue(payload);
    } catch {}
  });
}
