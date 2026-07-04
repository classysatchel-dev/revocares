# Image Setup Instructions

## Step-by-Step Guide to Add Your Images

You have 9 images that need to be added to the website. Follow these simple steps:

### Step 1: Locate Your Images

You should have these 9 images from your upload:
1. Analytics dashboard (glassmorphism design with charts)
2. Medical heartbeat/pulse graphic
3. Business executive portrait
4. Abstract ocean waves with stars
5. Medical receptionist with headset
6. Stethoscope on desk with papers
7. Doctor consulting with patient
8. Bright abstract waves (teal/blue)
9. Office team collaborating

### Step 2: Rename and Copy Images

Navigate to `c:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\`

Replace the placeholder files with your actual images using these exact names:

| Your Image | Rename To | Description |
|------------|-----------|-------------|
| Image 1 (Analytics dashboard) | `analytics-dashboard.jpg` | Dashboard visualization |
| Image 2 (Medical heartbeat) | `medical-heartbeat.jpg` | Pulse/ECG graphic |
| Image 3 (Executive portrait) | `executive-portrait.jpg` | CEO photo |
| Image 4 (Ocean waves dark) | `abstract-ocean-waves.jpg` | Dark wave background |
| Image 5 (Receptionist) | `receptionist.jpg` | Receptionist with headset |
| Image 6 (Medical desk) | `medical-desk.jpg` | Stethoscope on desk |
| Image 7 (Doctor-patient) | `doctor-patient.jpg` | Healthcare consultation |
| Image 8 (Bright waves) | `abstract-waves-bright.jpg` | Bright teal waves |
| Image 9 (Office team) | `office-team.jpg` | Team working together |

### Step 3: Verify Image Files

Make sure:
- ✅ All 9 files are in `public/images/` folder
- ✅ Filenames match exactly (case-sensitive on some systems)
- ✅ Files are in JPG or WebP format
- ✅ Images are optimized (ideally under 500KB each)

### Step 4: Test Locally

```bash
npm run dev
```

Open http://localhost:3000 and check:
- Home page "Why Revocare" section shows office team image
- Home page Leadership section shows executive portrait
- Leadership Team page shows executive portrait

### Step 5: Build and Deploy

```bash
npm run build
```

If build succeeds, you're ready to deploy to Netlify!

---

## Quick Windows Commands

To copy your images to the correct location (adjust paths as needed):

```cmd
REM Navigate to your images folder (update this path to where your images are)
cd "C:\Users\Fate Gaming Store\Downloads\YourImagesFolder"

REM Copy images to the public/images folder
copy image1.jpg "C:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\analytics-dashboard.jpg"
copy image2.jpg "C:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\medical-heartbeat.jpg"
copy image3.jpg "C:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\executive-portrait.jpg"
copy image4.jpg "C:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\abstract-ocean-waves.jpg"
copy image5.jpg "C:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\receptionist.jpg"
copy image6.jpg "C:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\medical-desk.jpg"
copy image7.jpg "C:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\doctor-patient.jpg"
copy image8.jpg "C:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\abstract-waves-bright.jpg"
copy image9.jpg "C:\Users\Fate Gaming Store\Downloads\OceanStack\public\images\office-team.jpg"
```

---

## Image Optimization Tips

Before copying, optimize your images:

**Option 1: Online Tools**
- TinyPNG.com - Free compression
- Squoosh.app - Advanced optimization

**Option 2: Photoshop/GIMP**
- Save for Web
- Quality: 80-85%
- Progressive JPG

**Option 3: Command Line (if you have ImageMagick)**
```bash
magick convert input.jpg -quality 85 -resize 1200x output.jpg
```

---

## Troubleshooting

**Images not showing after adding them:**
1. Check filenames match exactly (including .jpg extension)
2. Verify files are in `public/images/` not just `images/`
3. Hard refresh browser (Ctrl+F5)
4. Check browser console for 404 errors

**Build fails:**
1. Ensure all dependencies are installed: `npm install`
2. Check for errors in terminal
3. Verify Next.js config is correct

**Images too large:**
1. Compress using TinyPNG or similar tool
2. Aim for under 500KB per image
3. Use WebP format for better compression

---

## Next Steps

Once images are in place:
1. ✅ Test locally
2. ✅ Review all pages
3. ✅ Build for production
4. ✅ Deploy to Netlify (see DEPLOYMENT_GUIDE.md)
5. ✅ Share your live site!
