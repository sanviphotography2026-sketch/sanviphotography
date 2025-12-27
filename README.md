# Cinematic Photographer Portfolio

A dark-themed, premium photographer portfolio website built with Next.js, Tailwind CSS, and Cloudinary integration. Features a modern, minimal design with smooth animations and cinematic transitions.

## 🎨 Features

- **Dark Cinematic Theme** - Premium dark mode design with elegant typography
- **Full-Screen Hero Video** - Immersive video background with overlay
- **Portfolio Gallery** - Filterable image gallery with lightbox view
- **Video Portfolio** - Cinematic video showcase with modal player
- **Cloudinary Integration** - Dynamic image and video loading from Cloudinary folders
- **Content Management** - Easy-to-edit JSON configuration files
- **Responsive Design** - Mobile-first, fully responsive layout
- **Smooth Animations** - Framer Motion powered transitions
- **WhatsApp Integration** - Floating chat button
- **SEO Optimized** - Semantic HTML and proper metadata

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Cloudinary account (free tier works)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd adiport
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Cloudinary credentials:
```
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

4. Configure Cloudinary folders:
   - Create the following folders in your Cloudinary account:
     - `photos/wedding`
     - `photos/portrait`
     - `photos/travel`
     - `photos/cinematic`
     - `photos/commercial`
     - `videos`
   - Upload your images and videos to the respective folders

5. Update content configuration:
   - Edit `content/config.json` with your information
   - Update hero video URL, about section, services, testimonials, etc.

6. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

## 📁 Project Structure

```
adiport/
├── app/
│   ├── api/
│   │   └── cloudinary/     # API routes for fetching images/videos
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── About.tsx           # About section
│   ├── BookingForm.tsx      # Contact/booking form
│   ├── Footer.tsx          # Footer with social links
│   ├── Hero.tsx            # Hero section with video
│   ├── Navigation.tsx      # Sticky navigation
│   ├── PortfolioGallery.tsx # Image gallery with filters
│   ├── Services.tsx        # Services section
│   ├── Testimonials.tsx    # Client testimonials
│   ├── VideoPortfolio.tsx  # Video showcase
│   └── WhatsAppButton.tsx  # Floating WhatsApp button
├── content/
│   └── config.json         # Content configuration (edit this!)
├── lib/
│   ├── cloudinary.ts       # Cloudinary utilities
│   └── content.ts          # Content helpers
└── public/                 # Static assets
```

## ✏️ Customizing Content

All website content can be edited in `content/config.json` without touching any code. This file includes:

- **Hero Section**: Headline, subtext, video URL, CTA buttons
- **About Section**: Name, title, story, philosophy, stats, publications
- **Services**: Service cards with descriptions and pricing
- **Testimonials**: Client reviews and ratings
- **Contact Info**: Email, phone, WhatsApp, social media links
- **Cloudinary Config**: Folder names for organizing media

Simply edit the JSON file and restart the dev server to see changes.

## 🎬 Cloudinary Setup

1. **Create Account**: Sign up at [cloudinary.com](https://cloudinary.com)

2. **Get Credentials**: 
   - Cloud Name: Found in your dashboard
   - API Key & Secret: Settings → Security

3. **Create Folders**:
   - Go to Media Library
   - Create folders: `photos/wedding`, `photos/portrait`, `photos/travel`, `photos/cinematic`, `photos/commercial`, `videos`

4. **Upload Media**:
   - Upload images to respective photo folders
   - Upload videos to the `videos` folder
   - Images will automatically appear in the portfolio gallery
   - Videos will appear in the video portfolio section

## 🎨 Design Customization

### Colors
The color scheme is defined in Tailwind classes throughout components:
- Background: `#0b0b0b` (deep charcoal)
- Text: White/Gray variants
- Accent: Amber/Gold (`amber-500`)

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

Fonts are loaded from Google Fonts in `app/layout.tsx`.

### Animations
Animations are powered by Framer Motion. Customize timing and effects in individual components.

## 📱 Features Breakdown

### Hero Section
- Full-screen video background (muted, autoplay, loop)
- Dark gradient overlay
- Animated headline and CTAs
- Smooth scroll indicator

### Portfolio Gallery
- Filterable by category (Wedding, Portrait, Travel, Cinematic, Commercial)
- Masonry grid layout
- Hover effects with image darkening
- Fullscreen lightbox with keyboard navigation
- Lazy loading for performance

### Video Portfolio
- Grid of video thumbnails
- Fullscreen modal player
- Autoplay on open
- Video controls

### About Section
- Split layout (image + content)
- Stats display
- Publications showcase
- Scroll-triggered animations

### Services
- Premium service cards
- Pricing information
- Feature lists
- Direct booking links

### Booking Form
- Contact form with validation
- Multiple contact methods
- WhatsApp integration
- Form submission handling

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

Make sure to set environment variables in your hosting platform.

## 🔧 Environment Variables

Required environment variables:

- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` - Your Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For issues or questions, please open an issue on GitHub or contact the developer.

---

Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion
