---
title: My Short-Lived Experiment with MacPorts
description: "A tiny experiment: 30 days to see if MacPorts could replace Homebrew on my old Mac. Then I couldn't be bothered, and bought a new one."
date: 2026-12-27
aiNote: "I wrote the notes for this post in Swedish. An AI put them together and translated them into English."
tags:
  - Mac
  - Programming
  - Digital Tools
---

Another tiny experiment from Q1: evaluate [MacPorts](https://www.macports.org/) for 30 days. It looked like an alternative to [Homebrew](https://brew.sh/) on older Macs. Both are package managers, which means you use them to install and update programs from the terminal.

The annoying part was that more and more packages that used to work now had to be built from source. That's when I started considering MacPorts.

My hypothesis was that I could replace Homebrew and keep getting updates for my packages, despite my legacy OS.

![A beige 1984 Macintosh with a dark screen and a keyboard in front of it, on display behind a museum sign](./macintosh.jpg "Photo: Jason Leung / Unsplash")

## The Plan

I realized early on that I might not need to remove what's stable and already works. I could keep **both**, and only use MacPorts for command-line tools and the things that Homebrew builds from source, where it gets stuck.

So in December 2025 I made a list of the troublemakers.

- **Depends on CMake:** brotli, c-ares, exiftool, hidapi, libgit2, libuv, llvm, z3, zstd
- **Depends on Go:** act, hugo
- **Builds from source with configure:** automake, m4, expat, gnu, icu, libpng, pcre2
- **Python:** ninja (maybe run Python with mise instead?)
- **Make:** openssl

My gut feeling was that a lot of it could move to [mise-en-place](https://mise.jdx.dev/) (mise for short), instead of MacPorts or Homebrew. Maybe even the packages that still worked in Homebrew, now that it no longer supports my OS.

But what was the point of that computer anyway, once I had the new one?

## How It Went

It turned out I couldn't be bothered to care that much about this. But mise-en-place is my clear favorite. I still like Homebrew for installing apps, but mise is smoother for dev tools.

I also figured that once I got the new computer, Homebrew wouldn't be a problem for many years. So maybe I'd just skip MacPorts?

In November 2026 I bought a new MacBook, and I no longer have any problems installing updates with Homebrew. It was a short-lived experiment with MacPorts.

/ Rasmus
