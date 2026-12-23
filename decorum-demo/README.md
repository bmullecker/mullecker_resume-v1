# Decorum demo

`./build.sh /path/to/dayshift-website` rebuilds the demo on mullecker.com from the committed code on Dayshift's `main` branch. Pass a branch name as the second argument to try another one, such as `origin/staging`.

The real pages and API code run in the browser on a sample database, which is built from Dayshift's own migrations. Only `overlay/` is demo-specific: the view switcher, the sample clients (`stories.js`) and a few stand-in files. Private details are swapped out, and the build stops if any are found.
