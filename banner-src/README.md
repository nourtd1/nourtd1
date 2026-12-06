# Profile banner source

Animated banner for the profile README: a dot map of Africa (Natural Earth, public domain) with sync pulses travelling from Gisenyi, Rwanda. 120 frames, 24 fps, seamless 5-second loop.

To change the text or numbers, edit `banner.html`, then:

```bash
cd banner-src
npm install puppeteer-core            # uses the installed Chrome
node capture.mjs "$(pwd)/banner.html" "$(pwd)/frames" 120
python encode.py                      # writes ../assets/banner.webp and ../assets/banner.png
```

`capture.mjs` expects Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`; change `executablePath` on another machine. Font: Schibsted Grotesk (SIL Open Font License).
