import { NextRequest, NextResponse } from 'next/server';
import { getVideosFromFolder } from '@/lib/cloudinary';
import { getCloudinaryConfig } from '@/lib/content';

export async function GET(request: NextRequest) {
  try {
    const cloudinaryConfig = getCloudinaryConfig();
    const folder = cloudinaryConfig.videoFolder;
    
    const videos = await getVideosFromFolder(folder);
    
    return NextResponse.json({ videos, folder });
  } catch (error) {
    console.error('Error fetching videos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch videos' },
      { status: 500 }
    );
  }
}

