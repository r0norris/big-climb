# The Big Climb

11+ practice for children, with a parent portal. It starts with two climbers and a parent can add more. Plain HTML, CSS and JavaScript: no build step.

No names or progress are stored in this code. A parent types names in, and progress stays in the browser unless they connect their own Google Sheet.

## Put it online with GitHub Pages

1. On github.com, sign in and create a new **public** repository, for example `big-climb`.
2. On the new repository's page choose **uploading an existing file**.
3. From this folder drag in `index.html`, `README.md`, and the `css` and `js` folders. Click **Commit changes**.
4. Open **Settings**, then **Pages**. Under **Branch** choose `main` and `/ (root)`, then **Save**.
5. After a minute or two the page shows your address: `https://<your-username>.github.io/big-climb/`.

## Save progress to a Google Sheet

Open the app, go to the parent portal and follow **Save progress to a Google Sheet**. Never put the web app address, passcode or connection code in this repository.

## How it is laid out

- `js/bank-*.js`: the questions. Stages 1 to 5 match Years 1 to 5; stage 6 is 11+ level.
- Each stage has ten numbered levels, so there are 60. Questions that are worked out fresh get a little harder at each one.
- Add hand-written questions only to the end of a list: saved mistakes point at a question by its position.
- `js/store.js`: saving, and the rules that move a child's level up or down.
- `js/sheet.js`: the Google Sheet connection, its setup steps and the script parents paste into Google.
- `js/app.js`: home, base camp and practice. `js/exam.js`: timed tests and mock papers. `js/portal.js`: parent portal.
- `js/art.js`, `js/figs.js`: the scenery and the question drawings.

## Run it on a Mac

    python3 -m http.server 8791 --bind 127.0.0.1

Then open http://localhost:8791.

## Check the questions after a change

    /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc tests/check.js

`tests/fake-google.js` runs the real sheet script against a pretend spreadsheet in the browser.

## Update each year

The Kent pass standard is reset every autumn. Change it in the parent portal's settings; the starting value is in `Store.blankFamily` in `js/store.js`.
