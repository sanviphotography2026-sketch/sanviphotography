import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'YOUR_CLOUD_NAME',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || '',
});

export interface CloudinaryImage {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  folder?: string;
}

export interface CloudinaryVideo {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  duration?: number;
  folder?: string;
}

/**
 * Fetch all images from a specific Cloudinary folder
 */
export async function getImagesFromFolder(folder: string): Promise<CloudinaryImage[]> {
  try {
    const result = await cloudinary.search
      .expression(`folder:${folder} AND resource_type:image`)
      .sort_by('created_at', 'desc')
      .max_results(100)
      .execute();

    return result.resources
      .filter((resource: any) => resource.secure_url && resource.public_id) // Filter out invalid resources
      .map((resource: any) => ({
        public_id: resource.public_id,
        secure_url: resource.secure_url || cloudinary.url(resource.public_id, { secure: true }),
        width: resource.width || 0,
        height: resource.height || 0,
        format: resource.format || 'jpg',
        resource_type: resource.resource_type,
        folder: resource.folder,
      }));
  } catch (error) {
    console.error(`Error fetching images from folder ${folder}:`, error);
    return [];
  }
}

/**
 * Fetch all videos from a specific Cloudinary folder
 */
export async function getVideosFromFolder(folder: string): Promise<CloudinaryVideo[]> {
  try {
    const result = await cloudinary.search
      .expression(`folder:${folder} AND resource_type:video`)
      .sort_by('created_at', 'desc')
      .max_results(50)
      .execute();

    return result.resources.map((resource: any) => ({
      public_id: resource.public_id,
      secure_url: resource.secure_url,
      width: resource.width,
      height: resource.height,
      format: resource.format,
      resource_type: resource.resource_type,
      duration: resource.duration,
      folder: resource.folder,
    }));
  } catch (error) {
    console.error(`Error fetching videos from folder ${folder}:`, error);
    return [];
  }
}

/**
 * Get optimized image URL with transformations
 */
export function getOptimizedImageUrl(
  publicId: string,
  width?: number,
  height?: number,
  quality: number = 80
): string {
  const transformations: string[] = [];

  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  transformations.push(`q_${quality}`, 'f_auto', 'c_limit');

  return cloudinary.url(publicId, {
    secure: true,
    transformation: transformations.join(','),
  });
}

/**
 * Get optimized video URL with transformations
 */
export function getOptimizedVideoUrl(
  publicId: string,
  width?: number,
  height?: number,
  quality: string = 'auto'
): string {
  const transformations: string[] = [];

  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  transformations.push(`q_${quality}`, 'f_auto');

  return cloudinary.url(publicId, {
    resource_type: 'video',
    secure: true,
    transformation: transformations.join(','),
  });
}

export default cloudinary;

