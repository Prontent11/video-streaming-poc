"use client";

import Player from "@/components/Player";
import { useState } from "react";
// import Player from "../components/Player";

export default function HomePage() {
  const [playlistUrl, setPlaylistUrl] = useState<string | null>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const formData = new FormData();
    formData.append("video", e.target.files[0]);

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });
 
    const data = await res.json();
    setPlaylistUrl(`http://localhost:5000${data.playlist}`);
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>🎬 Video Streaming POC</h1>
      <input type="file" accept="video/*" onChange={handleUpload} />
      {playlistUrl && (
        <div style={{ marginTop: 20 }}>
          <Player src={playlistUrl} />
        </div>
      )}
    </main>
  );
}
