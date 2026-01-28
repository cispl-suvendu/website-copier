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
      const message = event.data;
      setLogs(prev => [...prev, message]);

      if (message.includes("Domain folder:")) {
        setDomain(message.split(":")[1].trim());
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
