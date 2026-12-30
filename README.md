# Skill Kids

A safe learning app for families. Parents choose step-by-step skill paths; children earn stars, badges, avatar items and family rewards. Made by Ndu Apps. Live at https://skillkids.nduapps.com

Works offline. Parents can sign in with Google to back up and share progress between phones (Firebase free Spark plan).

## Files

- index.html: the whole app
- lessons.js: the short lessons shown before each quiz
- get.html: the public page about the app, for Google Search
- privacy.html and delete-data.html: privacy policy and how to delete data
- firebase-config.js: your Firebase project settings. Never replace this file.
- firebase/ and fonts/: the sign-in code and the fonts, kept here so children's phones do not fetch them from other companies
- firestore.rules: security rules to paste into Firebase
- manifest.webmanifest and icons: for installing
- sw.js: makes the app work offline
- sitemap.xml and robots.txt: for Google Search

## Publishing an update

1. Upload the changed files.
2. Change the version in two places: APP_VERSION in index.html and VERSION in sw.js.
3. Phones pick up the new version the next time the app is opened with internet.
