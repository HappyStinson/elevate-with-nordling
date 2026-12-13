---
title: Spotify-varianter (testsida)
description: Testsida för att jämföra Spotify-spelare. Ska tas bort innan PR:en mergas.
date: 2026-12-13
layout: layouts/post.njk
permalink: /spotify-varianter/
eleventyExcludeFromCollections: true
---

<div class="message-box">
<p><strong>Testsida.</strong> Den ligger inte i några listor, flöden eller sajtkartan och tas bort innan PR:en mergas.</p>
</div>

<style>{% include "css/message-box.css" %}</style>

## 1. Kompakt album (det nya standardläget)

Så här blir alla Spotify-länkar i inläggen med den här PR:en: kompakt spelare, 152 px hög, utan tomrum under.

https://open.spotify.com/embed/album/0McmhRnqR8i0z4P3qk489Q

Text direkt efter spelaren, som "Now Go Listen" i Wondrous Bughouse.

## 2. Kompakt spellista

https://open.spotify.com/playlist/2q8qlCMX5WMkhnEsaTjYwN

Text direkt efter spelaren.

## 3. Stor spelare (352 px)

Den fulla spelaren med låtlista, som Spotify föreslår som standard.

<div class="eleventy-plugin-embed-spotify"><iframe style="border-radius:12px; height:352px;" title="Spotify album" src="https://open.spotify.com/embed/album/0McmhRnqR8i0z4P3qk489Q" width="100%" height="352" frameborder="0" allowtransparency="true" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>

Text direkt efter spelaren.

## 4. Som det ser ut idag (16:9)

Så här ser det ut på sajten nu: kompakt spelare, men med tomrum under.

<div class="eleventy-plugin-embed-spotify"><iframe style="border-radius:12px; aspect-ratio:16/9; height:auto;" title="Spotify album" src="https://open.spotify.com/embed/album/0McmhRnqR8i0z4P3qk489Q" width="100%" height="352" frameborder="0" allowtransparency="true" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>

Text direkt efter spelaren.
