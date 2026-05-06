// utils/convertImage.ts
import { ImageItem } from "@/app/pages/transactions/data";
import imageCompression from 'browser-image-compression';

/**
 * Converts a backend ImageItem to a File-like object
 * compatible with FileItemSquare
 */
const API_URL = import.meta.env.VITE_API_BASE_URL;

// Local Path
/*export async function imageItemToFile(
  img: ImageItem
): Promise<File & { __existing?: true; id?: number; original?: ImageItem }> {
  const normalizedPath = img.path.replace(/\\/g, "/");
  const resp = await fetch(`${API_URL}/${normalizedPath}`, { credentials: "include" });
  const blob = await resp.blob();

  const filename = normalizedPath.split("/").pop() || `image-${img.id}`;
  const file = new File([blob], filename, { type: blob.type || "application/octet-stream", lastModified: Date.now() });

  // mark so we DON'T upload it again
  (file as any).__existing = true;
  (file as any).id = img.id;
  (file as any).original = img; // keep original metadata if needed

  return file as File & { __existing?: true; id?: number; original?: ImageItem };
}*/

function getFileKeyFromUrl(url: string): string {
  const urlObj = new URL(url);
  return urlObj.pathname.slice(1); // remove leading '/'
}

// AWS path
export async function imageItemToFile(
  img: ImageItem
): Promise<File & { __existing?: true; id?: number; original?: ImageItem }> {
  try {
    // Use full URL directly
    const url = img.path;

    // Fetch without credentials (public S3)
    //const resp = await fetch(url);
    const fileKey = getFileKeyFromUrl(url);
    console.log('fileKey: ', fileKey);
    const resp = await fetch(`${API_URL}/transaction/file?key=${fileKey}`);

    if (!resp.ok) {
      throw new Error(`Failed to fetch image: ${resp.status}`);
    }

    const blob = await resp.blob();

    // Get filename from URL
    const filename = url.split("/").pop() || `image-${img.id}`;

    const file = new File([blob], filename, {
      type: blob.type || "application/octet-stream",
      lastModified: Date.now(),
    });

    // mark so we DON'T upload it again
    (file as any).__existing = true;
    (file as any).id = img.id;
    (file as any).original = img;

    return file as File & { __existing?: true; id?: number; original?: ImageItem };
  } catch (err) {
    console.error("Error converting image to File:", err, img);
    return null as any; // return null or handle fallback
  }
}

/**
 * Compress or resize an image only if it exceeds limits
 * @param file Original File
 * @param maxSizeMB Max allowed size in MB
 * @param maxWidthOrHeight Max width/height in px
 */
export const resizeIfNeeded = async (
  file: File,
  maxSizeMB = 1,
  maxWidthOrHeight = 1920
): Promise<File> => {
  const fileSizeMB = file.size / 1024 / 1024; // convert bytes to MB

  // Only resize/compress if file is too big
  if (fileSizeMB <= maxSizeMB) return file;

  const options = {
    maxSizeMB,
    maxWidthOrHeight,
    useWebWorker: true,
    initialQuality: 0.8, // JPEG compression quality
  };

  try {
    const resizedFile = await imageCompression(file, options);
    return resizedFile;
  } catch (error) {
    console.error('Image resize/compression failed', error);
    return file; // fallback to original
  }
};
