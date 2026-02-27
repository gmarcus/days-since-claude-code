# Days Since Claude Code Release

A tongue-in-cheek counter that tracks how many days it's been since the last [Claude Code](https://github.com/anthropics/claude-code) release — complete with escalating snarky commentary the longer it's been.

**Live site:** https://gmarcus.github.io/days-since-claude-code/

## About

This is a quick and fun page created to test out the [GSD framework](https://github.com/coleam00/gsd) for Claude Code. The entire site — design, code, and deployment — was built using GSD's structured workflow.

## How it works

- Fetches the latest Claude Code release date from the GitHub API
- Calculates the number of days since that release
- Displays a snarky message that escalates in tone the longer it's been
- Caches the result locally so it doesn't hammer the API

## Stack

Pure static site — no build step, no dependencies:
- `index.html` — layout
- `style.css` — styling (retro workplace-safety-sign aesthetic)
- `script.js` — release date fetch, day counter, snark engine
