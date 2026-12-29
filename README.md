# The Daily Field Guide

A free, installable personal dashboard (PWA) with local-only storage.

## Included in this prototype
- Four editable spaces: Wolfe & Woman, Content & Visibility, Personal Life, Professional Development.
- Daily check-ins, time logs, energy, context notes, and next-day recommendations.
- Editable time blocks (Morning, Nap time, Evening, Flex time) with task suggestions assigned to a realistic part of the day.
- Weekly review based on saved daily logs.
- Vision & Alignment section with editable personal vision-board image.
- Editable goals and activities.
- Wolfe & Woman February 2027 launch tracker with four workstreams, editable milestones, priorities, target dates, and completion status.
- JSON export/import backup.
- Offline shell after first load and install-to-home-screen support.

## Publish free with GitHub Pages
1. Create or sign in to a free GitHub account.
2. Create a new **public** repository, e.g. `daily-field-guide`.
3. Upload every file in this folder to the repository's root (not the ZIP itself).
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**; select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your site URL will look like `https://YOUR-USERNAME.github.io/daily-field-guide/`.
7. Open that HTTPS URL on your iPhone in Safari. Tap **Share → Add to Home Screen**. Turn on **Open as Web App** if shown, then tap Add.

## Install on iPhone
Use Safari (not an in-app browser) and the published HTTPS URL:
- Tap the Share icon.
- Choose Add to Home Screen.
- Name it The Daily Field Guide and tap Add.

## How to change it later
### No-code changes inside the app
Use **Customize** to rename each space, edit its activity list, and adjust the time-block names, windows, frequency, and purpose. Use **Goals & projects** to add, edit, or remove goals and manage the W&W launch milestones. Each milestone can have a workstream, priority, optional target date, and completion status. Upload a replacement vision-board image in **Vision & alignment**.

### Back up your information
Use **Export backup** regularly. This downloads a JSON file containing your settings, logs, goals, and vision-board image. Keep it somewhere safe. Use **Import backup** to restore it.

### Code/layout changes
Edit `index.html` for layout and visual styling, `app.js` for behavior and planning logic, `manifest.webmanifest` for app identity, and `sw.js` for offline cache files. After editing, upload the changed files to the same GitHub repository. GitHub Pages republishes automatically.

## Important privacy and storage note
This version stores data in the browser's local storage on the device where it is used. It does not sync between devices and has no account/login or cloud database. Clearing browser data can remove logs, so export backups. Avoid storing sensitive information in the notes.

## Current planning logic
Daily recommendations prioritize unfinished starter activities in spaces with no logged activity, adjust for low/high energy, assign suggested work to a time block (W&W to Nap time, content to Morning, personal logistics to Flex time, and education to Evening), and flag when logged time exceeds the next day's available focused time. Time-block assignments are starting suggestions; edit the blocks in Customize as your real routine becomes clearer. Weekly suggestions highlight less-active spaces and prompt a vision-aligned action. These are intentionally transparent starter rules, not AI predictions. We can tune them as your workflow evolves.


## Version 6 — Daily Briefing repair
- Adds a Daily Briefing at the top of the Today screen, preserving the existing high-priority planning experience.
- Separates the day's focus into Must move, Should move, and Could move.
- Uses open W&W milestones and their existing priority/target-date settings first, then supplements with the saved adaptive plan and lightweight default prompts.
- Shows suggested time blocks beside each focus item.
- Keeps the existing local-storage key and data structure so existing V4 data remains available on the same browser.
- Updates the service-worker cache to V6 and cache-busts the app script so the browser requests the matching JavaScript instead of reusing an older cached copy.
