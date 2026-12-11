# Nico & Raiko (n3ko212)

Static site + two tiny Vercel functions. No build step.

- `index.html` : the site. Edit TRACKS, SERVICES, GEAR and SOCIALS near the bottom.
- `intro.mp4` : plays first on every load and fades out when it ends (no skip button).
- `music/` and `img/` : songs, covers and gear photos.
- `secret.html` + `api/` : the hidden "Inner circle" news page.

## Secret news page
Open the site and tap the n3ko212 logo 5 times (or go to `/secret`).

Setup (once), in Vercel: Project → Settings → Environment Variables:
- `NEWS_PASSWORD` : the password you give to your inner circle (required)
- `NEWS_SECRET` : any long random text (optional, makes login tokens harder to forge)
Then redeploy.

Post news by editing `api/_news.js` on GitHub (add a post at the top and commit). The news lives on the server and is only sent to people who log in.
