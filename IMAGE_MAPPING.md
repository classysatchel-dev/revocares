# Image Mapping Guide

This document maps the uploaded images to their locations in the website.

## Image Files to Replace

Replace the placeholder files in `public/images/` with your actual images:

1. **analytics-dashboard.jpg** → Image 1 (Analytics dashboard with glassmorphism design)
   - Used for: Analytics & reporting sections
   - Dimensions: Recommended 800x600px or higher

2. **medical-heartbeat.jpg** → Image 2 (Medical heartbeat/pulse with abstract design)
   - Used for: Medical billing and healthcare sections
   - Dimensions: Recommended 800x600px or higher

3. **executive-portrait.jpg** → Image 3 (Business executive in suit)
   - Used for: Leadership page (CEO portrait)
   - Currently used on: Home page leadership section, Leadership Team page
   - Dimensions: Recommended 600x800px (portrait orientation)

4. **abstract-ocean-waves.jpg** → Image 4 (Abstract ocean waves with stars)
   - Used for: Background or decorative sections
   - Dimensions: Recommended 1200x800px or higher

5. **receptionist.jpg** → Image 5 (Medical receptionist with headset)
   - Used for: Front Office Support service pages
   - Dimensions: Recommended 800x600px or higher

6. **medical-desk.jpg** → Image 6 (Stethoscope on desk with medical papers)
   - Used for: Medical billing and coding service pages
   - Dimensions: Recommended 800x600px or higher

7. **doctor-patient.jpg** → Image 7 (Doctor consulting with patient)
   - Used for: Patient care and testimonial sections
   - Dimensions: Recommended 800x600px or higher

8. **abstract-waves-bright.jpg** → Image 8 (Bright abstract waves in teal/blue)
   - Used for: Background sections, hero areas
   - Dimensions: Recommended 1200x800px or higher

9. **office-team.jpg** → Image 9 (Office team collaborating)
   - Used for: "Why Revocare" section on home page
   - Currently used on: Home page
   - Dimensions: Recommended 800x600px or higher

## How to Replace Images

1. Rename your uploaded images to match the filenames above
2. Replace the placeholder files in `public/images/` directory
3. Ensure images are optimized for web (compressed, appropriate format)
4. Recommended formats: WebP (best), JPG (good), PNG (for transparency only)

## Current Usage

### Home Page (`app/page.jsx`)
- `/images/office-team.jpg` - "Why Revocare" section
- `/images/executive-portrait.jpg` - Leadership section (CEO)

### Leadership Team Page (`app/leadership-team/page.jsx`)
- `/images/executive-portrait.jpg` - CEO portrait

## Additional Notes

- All images are served from the `public/images/` directory
- Next.js automatically optimizes images when using the Image component
- Current implementation uses standard `<img>` tags for simplicity
- For better performance, consider migrating to Next.js Image component
