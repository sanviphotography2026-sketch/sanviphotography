# Quick Setup Guide

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Configure Cloudinary

1. Sign up at [cloudinary.com](https://cloudinary.com) (free account works)
2. Get your credentials from the dashboard:
   - Cloud Name
   - API Key
   - API Secret

3. Create `.env.local` file in the root directory:
```
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here
```

## Step 3: Set Up Cloudinary Folders

In your Cloudinary Media Library, create these folders:

### Photo Folders:
- `photos/wedding`
- `photos/portrait`
- `photos/travel`
- `photos/cinematic`
- `photos/commercial`

### Video Folder:
- `videos`

Upload your images and videos to the respective folders.

## Step 4: Update Content

Edit `content/config.json` with your information:

1. **Hero Section**: Update headline, subtext, and video URL
2. **About**: Add your name, story, experience, etc.
3. **Services**: Customize service offerings and pricing
4. **Testimonials**: Add client reviews
5. **Contact**: Update email, phone, WhatsApp, social links
6. **Cloudinary**: Update cloud name in the config (if different from env)

## Step 5: Update Hero Video

1. Upload your hero video to Cloudinary
2. Copy the video URL
3. Update `hero.videoUrl` in `content/config.json`

## Step 6: Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Step 7: Build for Production

```bash
npm run build
npm start
```

## Tips

- All content can be edited in `content/config.json` - no code changes needed!
- Images automatically load from Cloudinary folders based on category
- Videos load from the `videos` folder
- The site is fully responsive and works on all devices
- WhatsApp button links directly to your number for instant contact

## Troubleshooting

**Images not loading?**
- Check Cloudinary folder names match exactly
- Verify environment variables are set
- Check browser console for errors

**Video not playing?**
- Ensure video URL in config.json is correct
- Check video format (MP4 recommended)
- Verify video is publicly accessible in Cloudinary

**Build errors?**
- Make sure all environment variables are set
- Check that `content/config.json` is valid JSON
- Verify all dependencies are installed

