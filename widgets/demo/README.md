# Time Lab: a working local example

*By Adrian Dunkley*

Open [time-lab.html](time-lab.html) by downloading the file and opening it in a browser. GitHub's source view does not run it automatically.

1. Enter one task and your estimate.
2. Start when you begin the task.
3. Pause when you step away, and resume when ready.
4. Finish and compare elapsed time with your estimate.
5. Optionally save a note and export the session.

The demo uses original local HTML, CSS and JavaScript. No external libraries, network requests, account, analytics or persistent browser storage are required. It does not notify you when the tab is closed. It measures elapsed task time to help you compare estimates, not ADHD or cognitive ability.

For developers, run from this directory:

```sh
node test-time-lab.cjs
```

The test checks the model's estimate validation, signed differences, pause/resume, saving, discarding, clearing and elapsed formatting. It also simulates button interactions and JSON export in a mock DOM. It passed when the files were created. Real headless Chromium tests passed at desktop (1366 × 900) and mobile (375 × 812) widths. The tests exercised the timer, pause/resume, comparison, save, actual download, history clearing and reload, with no JavaScript errors, HTTP requests or horizontal overflow. Initial and result screenshots were reviewed. Assistive-technology testing with a real screen reader remains outstanding.

If Playwright and Chromium are installed, run the optional browser integration test with `node test-time-lab-browser.cjs`. Set `CHROMIUM_EXECUTABLE` to a local Chromium path if needed. Set `TEST_SCREENSHOT_DIR` to save screenshots in a chosen directory.

[Back to widgets](../README.md)
