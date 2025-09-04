// import { NextResponse } from "next/server";

// export async function GET(req: Request) {
//   const { searchParams } = new URL(req.url);
//   const targetUrl = searchParams.get("url");

//   if (!targetUrl) {
//     return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
//   }

//   try {
//     const response = await fetch(targetUrl, {
//       headers: {
//         "User-Agent":
//           "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
//       },
//     });

//     const html = await response.text();
    
//     // Regex to find the first img tag's src attribute
//     const imgSrcMatch = html.match(/<img[^>]*src=["']([^"']+)["']/i);
//     const firstImgSrc = imgSrcMatch ? imgSrcMatch[1] : null;

//     return NextResponse.json({ imageSrc: firstImgSrc });
//   } catch (error: any) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }









import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const targetUrl = searchParams.get("url");

  if (!targetUrl) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  try {
    let finalImageUrl = targetUrl;

    // If user passed a Freepik HTML page, extract <img src="">
    if (!targetUrl.match(/\.(jpg|jpeg|png|webp|gif)$/i)) {
      const pageResponse = await fetch(targetUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
        },
      });

      if (!pageResponse.ok) {
        return NextResponse.json(
          { error: "Failed to fetch Freepik page" },
          { status: pageResponse.status }
        );
      }

      const html = await pageResponse.text();

      // Regex: find first image inside the HTML
      const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);
      if (!imgMatch) {
        return NextResponse.json(
          { error: "No image found on page" },
          { status: 404 }
        );
      }

      finalImageUrl = imgMatch[1];
    }

    // Now fetch the actual image
    const imgResponse = await fetch(finalImageUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
      },
    });

    if (!imgResponse.ok) {
      return NextResponse.json(
        { error: "Failed to fetch image" },
        { status: imgResponse.status }
      );
    }

    const contentType = imgResponse.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) {
      return NextResponse.json(
        { error: "URL did not return an image" },
        { status: 400 }
      );
    }

    const arrayBuffer = await imgResponse.arrayBuffer();

    return new NextResponse(Buffer.from(arrayBuffer), {
      headers: {
        "Content-Type": contentType,
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}



















// import { NextRequest, NextResponse } from "next/server";
// import sharp from "sharp";

// export async function GET(req: NextRequest) {
//   const { searchParams } = new URL(req.url);
//   const targetUrl = searchParams.get("url");

//   if (!targetUrl) {
//     return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
//   }

//   try {
//     // Fetch the HTML from the target URL
//     const response = await fetch(targetUrl, {
//       headers: {
//         "User-Agent":
//           "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
//       },
//     });

//     const html = await response.text();
    
//     // Regex to find the first img tag's src attribute
//     const imgSrcMatch = html.match(/<img[^>]*src=["']([^"']+)["']/i);
//     const firstImgSrc = imgSrcMatch ? imgSrcMatch[1] : null;

//     if (!firstImgSrc) {
//       return NextResponse.json({ error: "No image found on the page" }, { status: 404 });
//     }

//     // Resolve relative URL if needed
//     const imageUrl = new URL(firstImgSrc, targetUrl).href;
    
//     // Fetch the image
//     const imageResponse = await fetch(imageUrl);
//     if (!imageResponse.ok) {
//       throw new Error(`Failed to fetch image: ${imageResponse.statusText}`);
//     }
    
//     const arrayBuffer = await imageResponse.arrayBuffer();
//     const buffer = Buffer.from(arrayBuffer);

//     // Process image with Sharp
//     const processedImage = await sharp(buffer)
//       .resize({ width: 2000, withoutEnlargement: true }) // Scale up to 2000px width if smaller
//       .sharpen() // Apply sharpening
//       .jpeg({ quality: 90, mozjpeg: true }) // Convert to high-quality JPEG
//       .toBuffer();

//     // Return the processed image
//     return new NextResponse(processedImage as BodyInit, {
//       headers: {
//         "Content-Type": "image/jpeg",
//         "Content-Disposition": "attachment; filename=\"enhanced-image.jpg\"",
//       },
//     });
//   } catch (error: any) {
//     console.error("Error processing image:", error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }
