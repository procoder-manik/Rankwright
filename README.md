# Rankwright: SEO Content Writer

Rankwright is a local-first SEO content workspace. You give it a brief, and it walks you through research, metadata, outline, drafting, images, FAQ, schema markup and export, using the AI provider of your choice with **your own API keys**.

There is no account, no database and no build step. The whole app is a single HTML file, plus a tiny zero-dependency Node.js server that relays AI calls for providers that block direct browser requests.

## Download and run on your computer

Rankwright is not hosted online. You download it once and run it on your own computer, and you add your own AI API keys.

### 1. Download (one click)

**[⬇ Download Rankwright.zip](https://github.com/procoder-manik/Rankwright/raw/main/Rankwright.zip)**

### 2. Unzip

Right-click the downloaded file and choose **Extract All** (Windows) or double-click it (Mac). You get a `Rankwright` folder. Keep all its files together.

### 3. Install Node.js (one time)

Download the **LTS** version from <https://nodejs.org> and install it.

### 4. Start the app

- **Windows:** open the `Rankwright` folder and double-click `start-windows.bat`. If Windows warns you, click **More info** then **Run anyway**, and allow Node.js through the firewall.
- **Mac:** right-click `start-mac.command`, choose **Open**, then **Open** (first time only).

Your browser opens at <http://localhost:8787>. Keep the black server window open while you work. To stop, close that window or press `Ctrl+C`.

### 5. Add your API keys

1. Open **AI models & keys** in the app.
2. Paste the API key for each AI provider you want to use. Get keys from the provider's website (for example Anthropic, OpenAI or Google AI Studio).
3. Click **Test all that are on**.

Your keys stay in your own browser and are only sent to the AI provider you choose. You pay your provider directly for what you use.

---

## Features

Each step has its own view in the sidebar:

| View | What it does |
| --- | --- |
| **Project brief** | Site, topic, keywords, audience, page type and tone |
| **Research & competitors** | Research brief and competitor analysis |
| **Meta title, description, slug & H1** | Metadata options to pick from |
| **Outline, TOC & link plan** | Structure, table of contents and internal link plan |
| **Content editor** | Draft and edit the full article |
| **Image plan** | Prompts, alt text, file names and captions, with image generation |
| **FAQ** | FAQ section for the page |
| **Schema markup** | JSON-LD, ready for the Rich Results Test and Schema Validator |
| **Export** | Word, HTML, Markdown, CSV, JSON backup, or one ZIP of everything |
| **Guest posts & link building** | Pitch, bio and outreach extras |
| **SEO toolkit** | Quick one-off tools that use your brief |
| **History** | Every piece is saved automatically, grouped by website and page type |
| **User manual** | In-app guide |
| **AI models & keys** | Provider setup, key testing and model selection |

### Supported AI providers

Claude (Anthropic), OpenAI, Gemini, OpenRouter, Groq, Mistral, Cerebras, Together, DeepSeek, Kimi (Moonshot), Qwen (DashScope), xAI and Perplexity. A local OpenAI-compatible endpoint on `localhost` also works.

### Export formats

- **ZIP**: Word file, HTML, Markdown, schema, image SEO sheet and generated images named by SEO file name
- **Word (.docx)**: opens in Word and Google Docs
- **HTML**: with alt text and schema, or copy as CMS-ready HTML
- **Markdown**, **image SEO sheet (.csv)** and **project backup (.json)**

## Quick start

### Requirements

[Node.js](https://nodejs.org) 18 or newer (LTS recommended). Nothing else to install.

### Windows

Double-click `start-windows.bat`. If SmartScreen appears, click **More info** then **Run anyway**, and allow Node.js through the firewall.

### macOS

Right-click `start-mac.command`, choose **Open**, then **Open** (first time only). If it still will not run:

```bash
chmod +x start-mac.command
```

### Any platform (command line)

```bash
node rankwright-server.js
```

The app opens at <http://localhost:8787>. Keep the server window open while you work; press `Ctrl+C` to stop.

### First run

1. Open **AI models & keys**.
2. Paste the API key for each provider you want to use.
3. Click **Test all that are on**.
4. Create a project from **Project brief** and work down the sidebar.

## Running without the server

You can double-click `rankwright-seo-writer.html` directly. Claude, OpenAI, Gemini, OpenRouter, Groq, Mistral, Cerebras and Together work this way. DeepSeek, Kimi, Qwen, xAI and Perplexity need the local server (or can be used through OpenRouter).

## Server configuration

`rankwright-server.js` serves the app and exposes a `/proxy?u=<url>` relay. It binds to `127.0.0.1` only.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `8787` | Port to listen on |
| `EXTRA_HOSTS` | none | Comma-separated extra hosts allowed for AI (POST) calls |
| `ALLOW_ANY_HOST` | unset | Set to `1` to allow AI calls to any host |

macOS / Linux:

```bash
PORT=9000 EXTRA_HOSTS=my-llm.example.com node rankwright-server.js
```

Windows (PowerShell):

```powershell
$env:PORT=9000; $env:EXTRA_HOSTS="my-llm.example.com"; node rankwright-server.js
```

How the relay behaves:

- **POST** requests (AI calls) are only forwarded to a built-in allowlist of known AI hosts, plus anything in `EXTRA_HOSTS`.
- **GET** requests to any `http(s)` site are allowed, so the app can import images and pages from your website.
- Cookies and origin/referrer headers are stripped, and upstream timeouts are 3 minutes.

## Your data and privacy

- Projects, history, images and API keys are stored in your **browser's local storage**. They are not sent anywhere except to the AI provider you choose.
- Opening the HTML file directly and opening `http://localhost:8787` use **separate** browser storage. Pick one, or move data between them with a backup.
- Use **History → Back up all** to save a backup, and **Restore / import** to load it.
- The page loads fonts and a few libraries (marked, docx, JSZip) from public CDNs, so an internet connection is needed for those.

## Project structure

```
rankwright-seo-writer.html   The entire app (UI and logic)
rankwright-server.js         Local server and AI relay (Node.js, no dependencies)
start-windows.bat            Windows launcher
start-mac.command            macOS launcher
README.md                    This file
Rankwright.zip               Ready-to-download package
README.txt                   Plain-text quick start
```

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `Node.js is not installed` | Install it from <https://nodejs.org> and run the launcher again |
| `Port 8787 is busy` | Close the other window, or start with a different `PORT` |
| `Host not allowed: …` | Restart with `EXTRA_HOSTS=that-host.com` |
| `could not reach …` | Check your internet connection, VPN or firewall |
| Provider fails in the standalone file | Use the server, or route it through OpenRouter |
| Projects missing after switching how you open the app | Storage is separate per origin; restore from a backup |
