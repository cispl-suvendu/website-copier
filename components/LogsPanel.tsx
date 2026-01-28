"use client";

import { useEffect, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function LogsPanel() {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const eventSource = new EventSource("/api/logs");
    eventSource.onmessage = e => {
      console.log("SSE connected");
      const data = JSON.parse(e.data);
      setLogs(prev => [...prev, data.message]);
    };

    return () => eventSource.close();
  }, []);

  return (
    <div className="w-1/2 border rounded p-2">
      <h3 className="font-semibold mb-2">Logs</h3>
      <ScrollArea className="h-full">
        {logs.map((log, i) => (
          <div key={i} className="text-sm font-mono">
            {log}
          </div>
        ))}
      </ScrollArea>
    </div>
  );
}
