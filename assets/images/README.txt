DROP YOUR IMAGES HERE
=====================

This folder is for the images/videos you want to add later.

The site currently uses styled placeholder frames that say things like
"Add team / office image here". To replace a placeholder with a real image:

1. Put your file in this folder, e.g. assets/images/team.jpg
2. In the relevant .html page, find the placeholder block:

     <div class="media-frame"><div class="ph">... Add ... image here</div></div>

   and replace it with:

     <div class="media-frame"><img src="assets/images/team.jpg" alt="Our team"></div>

For video, use:
     <div class="media-frame"><video src="assets/images/intro.mp4" autoplay muted loop playsinline></video></div>

Suggested images to add:
- Hero / homepage background or office photo
- "Why Revocare" team photo
- Leadership: Hasan R. Ahmed headshot (leadership-team.html, index.html)
- Mission image (our-passion.html)
- Optional logos for Meta / Microsoft / Verizon / IBM (leadership-team.html)
