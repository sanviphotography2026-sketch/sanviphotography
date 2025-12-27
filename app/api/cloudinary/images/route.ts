import { NextRequest, NextResponse } from 'next/server';
import { getImagesFromFolder } from '@/lib/cloudinary';
import { getCloudinaryConfig } from '@/lib/content';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category') || 'wedding';
    
    const cloudinaryConfig = getCloudinaryConfig();
    const folder = cloudinaryConfig.photoFolders[category as keyof typeof cloudinaryConfig.photoFolders] || cloudinaryConfig.photoFolders.wedding;
    
    const images = await getImagesFromFolder(folder);
    
    return NextResponse.json({ images, category, folder });
  } catch (error) {
    console.error('Error fetching images:', error);
    return NextResponse.json(
      { error: 'Failed to fetch images' },
      { status: 500 }
    );
  }
}

