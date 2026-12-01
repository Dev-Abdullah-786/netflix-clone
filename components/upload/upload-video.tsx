"use client";

import { useRef, useState } from "react";
import { upload } from "@imagekit/next";
import { Progress } from "@/components/ui/progress";

type IKUploadProps = {
  setVideoUrl?: (videoUrl: string) => void;
  setThumbnailUrl?: (thumbnailUrl: string) => void;
};

export default function Upload({
  setVideoUrl,
  setThumbnailUrl,
}: IKUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    const file = fileInputRef.current?.files?.[0];

    if (!file) {
      setError("Please select a video.");
      return;
    }

    if (file.size >= 20 * 1024 * 1024) {
      setError("Video must be smaller than 20MB.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setUploadProgress(0);

      // Get authentication parameters
      const authResponse = await fetch("/api/auth");

      if (!authResponse.ok) {
        throw new Error("Authentication failed.");
      }

      const auth = await authResponse.json();

      // Upload video
      const result = await upload({
        ...auth,
        file,
        fileName: file.name,
        folder: "/netflix-uploads",
        useUniqueFileName: true,
        onProgress: (event) => {
          if (event.total > 0) {
            setUploadProgress(Math.round((event.loaded / event.total) * 100));
          }
        },
      });

      if (setVideoUrl && result.url) {
        setVideoUrl(result.url);
      }

      if (setThumbnailUrl && result.thumbnailUrl) {
        setThumbnailUrl(result.thumbnailUrl);
      }

      setUploadProgress(100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
      setUploadProgress(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="mt-1 block w-full text-sm text-gray-900"
      />

      <button
        type="button"
        onClick={handleUpload}
        disabled={loading}
        className="mt-3 rounded-md bg-primary px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload Video"}
      </button>

      {uploadProgress !== null && (
        <div className="mt-4">
          <Progress value={uploadProgress} className="h-2" />
          <p className="mt-1 text-sm">{uploadProgress}%</p>
        </div>
      )}

      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}
