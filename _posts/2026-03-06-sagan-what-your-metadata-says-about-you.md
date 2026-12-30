---
layout: post
title: "Sagan: what your metadata says about you"
date: 2026-03-06 19:00:02 +0100
categories: [privacy, awareness]
image: sagan.png
---

"We don't read your messages" is a fine promise. It also leaves out the interesting part. Who you write to, at what time and how long you take to reply is usually enough to tell your story, and none of that is message content.

Explaining this is easy. Getting people to care about it is a different matter, so I built [Sagan](https://metadatos.ciberdefensavip.es/), a web app that shows what can be inferred about you from your own metadata.

[![Home page of Sagan](/static/img/sagan-home.webp){: width="1232" height="801"}](https://metadatos.ciberdefensavip.es/)

You feed it the data exports that platforms have to give you under GDPR. It currently understands Google, Apple, WhatsApp, Instagram, TikTok, X, Telegram, Spotify and Garmin. Timestamps alone are enough to work out when you sleep:

![Sleeping patterns inferred from periods without activity](/static/img/sagan-sleep.webp){: width="1232" height="791"}

Note that this one comes from **the absence of data**. Silence is also metadata.

My favourite part is the dossier, a report with what a third party could write about you: who is in your inner circle, who you talk to late at night, which relationships are growing and which ones are fading.

![Social network section of the dossier, with demo data](/static/img/sagan-dossier.webp){: width="1232" height="1399"}

Of course, asking you to upload your whole digital life to a stranger's website to learn about privacy would be somewhat contradictory, to say the least. **Everything is processed in your browser and your data is not sent anywhere.** You don't have to take my word for it: open the network tab and check. The only thing it may download from elsewhere is a public list to translate IP addresses into countries, and the lookup happens on your side.

Inferences are just that, and some will be wrong. That should not be much of a relief, since whoever is profiling you may not bother to double-check either.

Exports can take from minutes to weeks to arrive. Meanwhile, there is a demo with made-up data, which is also what you see in these screenshots. And if you end up wanting to do something about it, [I wrote a book](/privacy/awareness/2025/03/20/digital-security-for-celebrities.html) that has a chapter on metadata.
