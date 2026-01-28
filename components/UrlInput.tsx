"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function UrlInput() {
  const [url, setUrl] = useState("");

  const startCopy = async () => {
    await fetch("/api/crawl", {
      method: "POST",
      body: JSON.stringify({ url }),
    });
  };

  return (
    <div className="flex gap-2">
      <Input
        placeholder="Enter website URL"
        value={url}
        onChange={e => setUrl(e.target.value)}
      />
      <Button onClick={startCopy}>Copy Website</Button>
    </div>
  );
}
