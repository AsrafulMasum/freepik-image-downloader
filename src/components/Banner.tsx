"use client";

import React, { useRef } from "react";
import toast from "react-hot-toast";
import Upscaler from "upscaler";
import { x4 } from "@upscalerjs/esrgan-thick";

const Banner = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  // const handleDownload = async () => {
  //   const url = inputRef.current?.value;
  //   if (!url) {
  //     toast.error("Please enter a URL");
  //     return;
  //   }

  //   try {
  //     // Get the actual image blob from backend
  //     const res = await fetch(`/api/proxy?url=${encodeURIComponent(url)}`);
  //     if (!res.ok) {
  //       toast.error("Failed to fetch image");
  //       throw new Error("Failed to fetch image");
  //     }

  //     // ✅ Get binary data
  //     const blob = await res.blob();

  //     // Turn blob into image element
  //     const img = document.createElement("img");
  //     img.src = URL.createObjectURL(blob);
  //     await img.decode();

  //     // Upscale
  //     const upscaler = new Upscaler({ model: x4 });
  //     const upscaled = (await upscaler.upscale(img)) as string;

  //     // Trigger download
  //     const a = document.createElement("a");
  //     a.href = upscaled;
  //     a.download = "upscaled-image.png";
  //     a.click();

  //     URL.revokeObjectURL(img.src);
  //   } catch (error: any) {
  //     console.error("Error processing image:", error);
  //     toast.error(error.message);
  //   }
  // };

  const handleDownload = async () => {
    const url = inputRef.current?.value;
    if (!url) {
      toast.error("Please enter a URL");
      return;
    }

    try {
      // Fetch the image (binary) from your backend proxy
      const res = await fetch(`/api/proxy?url=${encodeURIComponent(url)}`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to fetch image");
      }

      const blob = await res.blob();

      // Make sure it is an image
      if (!blob.type.startsWith("image/")) {
        throw new Error("The fetched content is not an image");
      }

      // Create a temporary link to download the image
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "downloaded-image.jpg"; // or any default name
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(downloadUrl);

      toast.success("Image downloaded successfully!");
    } catch (error: any) {
      console.error("Error downloading image:", error);
      toast.error(error.message);
    }
  };

  return (
    <div className="banner">
      <h1 className="heading">Freepik Image Downloader</h1>
      <p className="description">
        Download premium images free from{" "}
        <a className="link" href="https://www.freepik.com">
          freepik.com
        </a>
      </p>
      <div className="input-container">
        <input
          ref={inputRef}
          className="input"
          type="text"
          placeholder="Enter the URL of the image"
        />
        <button onClick={handleDownload} className="button">
          Download
        </button>
      </div>
    </div>
  );
};

export default Banner;
