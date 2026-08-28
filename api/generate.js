// api/generate.js
//
// This runs on the SERVER (Vercel), never in the visitor's browser.
// The OpenAI API key lives here, in an environment variable — it is
// never sent to or visible from the website itself.

import OpenAI from "openai";
import { toFile } from "openai/uploads";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Vercel's default body size limit is small; raise it so a photo upload
// actually fits. 8mb is generous for a single compressed JPEG.
export const config = {
  api: {
    bodyParser: {
      sizeLimit: "8mb",
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const { image, description } = req.body || {};

    if (!image || typeof image !== "string") {
      res.status(400).json({ error: "Missing shop photo." });
      return;
    }
    if (!description || typeof description !== "string" || !description.trim()) {
      res.status(400).json({ error: "Missing branding description." });
      return;
    }

    // The frontend sends a data URL like "data:image/jpeg;base64,....".
    // Strip the prefix down to the raw base64 payload.
    const match = image.match(/^data:(image\/\w+);base64,(.+)$/);
    if (!match) {
      res.status(400).json({ error: "Photo was not in an expected format." });
      return;
    }
    const mimeType = match[1];
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, "base64");
    const extension = mimeType.split("/")[1] || "png";

    const inputFile = await toFile(buffer, `shop.${extension}`, { type: mimeType });

    const prompt =
      `Edit this real photo of a physical storefront/shop so it shows new ` +
      `branding applied to it: ${description.trim()}. Keep the building, ` +
      `angle, lighting and everything else in the photo unchanged — only ` +
      `add or change the signage, colors, and branding elements described. ` +
      `The result should look like a realistic photo of the same real ` +
      `location with new branding installed, not an illustration.`;

    const result = await client.images.edit({
      model: "gpt-image-2",
      image: inputFile,
      prompt,
    });

    const outputBase64 = result?.data?.[0]?.b64_json;
    if (!outputBase64) {
      res.status(502).json({ error: "The image service did not return a result." });
      return;
    }

    res.status(200).json({ image: `data:image/png;base64,${outputBase64}` });
  } catch (err) {
    // Log full detail on the server for debugging; never leak internals
    // (like key or account info) back to the browser.
    console.error("generate.js error:", err);
    res.status(500).json({
      error: "Something went wrong generating the preview. Please try again.",
    });
  }
}
