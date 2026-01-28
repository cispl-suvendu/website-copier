"use client"
import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'

function FileTree() {
  const [logs, setLogs] = useState<string[]>([]);
  const [zipReady, setZipReady] = useState(false);
  const [domain, setDomain] = useState<string | null>(null);

  useEffect(() => {
    const eventSource = new EventSource("/api/logs");

    eventSource.onmessage = (event) => {
      let message = event.data;

      // Try JSON parse (safe)
      try {
        const parsed = JSON.parse(event.data);
        if (parsed?.message) {
          message = parsed.message;
        }
      } catch {
        // not JSON, ignore
      }

      setLogs(prev => [...prev, message]);

      // ✅ Extract domain safely
      const match = message.match(/Domain folder:\s*(.+)/);
      if (match && match[1]) {
        setDomain(match[1].trim());
      }

      if (message.includes("ZIP archive ready")) {
        setZipReady(true);
      }
    };

  }, []);

  return (
    <>
      <div>FileTree</div>

      <Button
        disabled={!zipReady || !domain}
        onClick={() =>
          window.location.href = `/api/download?domain=${domain}`
        }
      >
        Download ZIP
      </Button>
    </>
  );
}

export default FileTree;
