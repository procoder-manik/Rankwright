Rankwright: SEO Content Writer
================================

Files in this folder (keep them together):
  rankwright-seo-writer.html  The app
  rankwright-server.js        Local server (lets every AI provider work)
  start-windows.bat           Start on Windows
  start-mac.command           Start on Mac
  README.txt                  This file

FIRST TIME SETUP
1. Install Node.js (LTS version) from https://nodejs.org

2. Start the app:
   Windows: double-click start-windows.bat
            If Windows asks, click "More info" then "Run anyway",
            and allow Node.js through the firewall.
   Mac:     right-click start-mac.command, choose Open, then click Open.
            (Only the first time. After that a double-click works.)
            If it still will not open, open Terminal in this folder and run:
            chmod +x start-mac.command

3. The app opens at http://localhost:8787 in your browser.
   Keep the black server window open while you work.

4. Go to "AI models & keys", paste your keys, click "Test all that are on".

WITHOUT THE SERVER
You can also double-click rankwright-seo-writer.html directly.
Claude, OpenAI, Gemini, OpenRouter, Groq, Mistral, Cerebras and Together
work this way. DeepSeek, Kimi, Qwen, xAI and Perplexity need the server,
or use them through OpenRouter.

NOTE ON YOUR DATA
Projects, history and images are saved in your browser.
Opening the file directly and opening http://localhost:8787 keep separate data.
Use History > Back up all to save a backup, and Restore / import to load it.

TO STOP
Close the server window, or press Ctrl + C in it.
