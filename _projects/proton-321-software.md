---
layout: single
title: "PROTON 321: the software"
description: The ESP32-S3 program inside PROTON 321. Band rules, sound path, Wi-Fi setup, and what actually comes out of the speaker.
permalink: /projects/proton-321/software/
header:
  teaser: /assets/img/2026/proton/software-wiring.png
importance: 3
category: electronics
---

**Status: written and tested on a PC, not yet on the real chip.** The ESP32 arrives later this month. Back to the main page: [PROTON 321](/projects/proton-321/).

The board in [PROTON 321](/projects/proton-321/) is run by an ESP32-S3. Its program decides everything from two wires: the radio's 14 V supply (is the radio on?) and the AM stage's supply (is the switch on AM?). It presses the radio's own ON and OFF buttons when it needs to, and a relay decides whether the speaker gets the radio's AM or the board's music. Claude, the AI assistant I'm building this with, wrote the code. I set the rules for how it should behave.

{% include figure image_path="assets/img/2026/proton/software-wiring.png" alt="Diagram of the radio, the add-on board and the network" caption="What the program sees and touches. Red arrows are the board acting on the radio: pressing its buttons and replacing its sound. Everything else is listening." %}

## The band button

- Coming to AM always gives the network player (AM1).
- A quick tap to FM and back (under a second) gives the real AM radio (AM2). The same tap again goes back to the player.
- On FM and on real AM the board switches itself off completely, so the radio is stock.
- AM2 is never remembered. After FM, a power cut or a restart it is the player again.

{% include figure image_path="assets/img/2026/proton/software-band-rules.png" alt="State diagram of the band button" caption="Only AM1 keeps the board powered. Grey states have the board off." %}

With the radio off but the switch left on AM, the board stays awake and listens: for the web page, for my home server, and later for "hey Proton". If I move the switch to FM while the radio is off, the board notices (a resistor lifts the AM wire a little) and turns itself off.

There are two ways to turn it off. **Turn off** switches the radio off but keeps the board awake, so the page, my server and the alarms can still reach it. **Shut down** leaves the radio alone and does what a tap to real AM does: a falling chime, the relay hands back to the radio's own AM, and the board cuts its own power. Nothing can reach it after that; it comes back on the next press of ON or a tap to FM and back, as the player again.

With the board switched off its relay is open and its transistors are off, so the radio works as stock: the audio wire is cut off from the audio board, the AM stage isn't quieted, the button circuits sit open, and nothing transmits. Only sense resistors stay connected, drawing about a tenth of a milliamp, and the board wakes for a couple of seconds when the radio is plugged in or moved to AM. In the simulation the open relay contact changes the AM sound by less than a thousandth of a dB.

Two short chimes tell the modes apart, since nothing on the radio can show it: a rising one when the board starts, a falling one before it hands over to real AM. Both can be switched off.

## Inside

One loop runs every 10 ms: read the two wires, decide, then set the relay, the button presses and the board's own power. The decision part is plain C with no ESP32 calls, so exactly the same file runs on the board, in the PC tests, and inside the circuit simulation of the radio.

The music side is three tasks passing sound along two buffers in the ESP32's extra memory: one fetches the stream, one decodes it, one feeds the audio board. It plays MP3, AAC, FLAC and Ogg/Opus, follows station playlists and redirects, and waits for 1.5 seconds of sound before the relay switches over. Short Wi-Fi hiccups are covered with silence for up to 4 seconds; after that the relay hands back to real AM rather than flapping.

{% include figure image_path="assets/img/2026/proton/software-sound-path.png" alt="Diagram of the sound path from the internet to the audio board" caption="Fetch, decode, play. The buffers hold about 30 s of a normal stream and 4 s of decoded sound." %}

## Setting it up

No app, no account. If the radio has no Wi-Fi saved, or can't find it for a minute, it opens its own hotspot, "Proton-Setup", with a page to pick the network, the station and the level. The page has a password once you set one. Wi-Fi is only on in AM1, so on FM and real AM there's nothing transmitting near the tuner.

{% include figure image_path="assets/img/2026/proton/software-wifi.png" alt="Diagram of the Wi-Fi states" caption="Home network first, its own hotspot as the fallback." %}

## What comes out: a FLAC stream, start to speaker

I asked what actually reaches the speaker when it plays a FLAC file from my music server. The digital part was checked by putting test tones through a copy of the program's own sample handling; the analog part comes from the circuit simulation of the radio.

1. **Decode.** FLAC comes in at 16 or 24 bits, stereo. The program keeps the top 16 bits. For a radio this is plenty: 16 bits is CD quality.
2. **Stereo to mono.** The radio has one speaker, so left and right are averaged. Sound in the middle stays as loud, sound on one side only drops 6 dB, and anything recorded out of phase between the channels cancels (rare in practice).
3. **Level.** The software level (default 15%) is applied, and the result goes to the audio board as 32-bit samples at the stream's own sample rate. Nothing is resampled.
4. **Audio board.** A PCM5102 DAC, 2.1 V at full scale, so about 0.3 V at 15%.
5. **The radio.** Through the relay into the volume knob, the bass and treble network and the original amplifier.

{% include figure image_path="assets/img/2026/proton/software-audio-chain.png" alt="Two charts: the radio's frequency response, and a quiet test tone through the program" caption="Left: the radio's own response from the audio board to the speaker wires (simulation, volume at half). Right: a very quiet tone through the program, with the old and the new way of applying the level." %}

What I learned from it:

- **The software is no longer the weakest link.** The first version applied the level and then rounded back to 16 bits, which left its own noise 76 dB below the loudest the music could be. Writing 32-bit samples instead brings that to 92 dB, about as quiet as the audio board itself. Either way it's far below what a clock radio speaker in a room can show, but the fix cost a few lines.
- **The radio shapes the sound more than anything digital.** With the knobs at the middle, the volume control's loudness tap lifts the bass by about 4 dB around 80 to 100 Hz, and the top end falls off: about 5 dB down at 10 kHz and 8 dB at 20 kHz. Treble at full brings the highs back to roughly flat. Whether the 4 inch speaker can follow that bass is not in the simulation.
- **High resolution buys nothing here.** A 96 kHz file plays at 96 kHz, but the radio is already 8 dB down at 20 kHz, and the bigger file leaves less time in the buffers to ride out Wi-Fi gaps.
- **Level against FM.** At 15% a full-scale test tone at half volume comes out about as loud as a loud FM station in the simulation. Listening to sample FM recordings, 15% sounded a bit louder than FM, and I'm keeping it; I'll match it by ear on the real radio.
- **One song, then AM.** The player treats a FLAC file like a station: when the song ends, the relay hands back to real AM. Playing my music server properly (a queue or playlists) is still to come.

## How it's tested

- **On the PC:** every band-button situation, all tap patterns, the chimes, and thousands of random sessions with switch bounce, power cuts and restarts. All pass.
- **In an ESP32 emulator:** the whole program with real internet stations, the web page and the box interface. Not in the emulator: Wi-Fi, the audio board, the sense wires.
- **Inside the circuit simulation:** the real decision code runs every 10 ms against a simulation of the board and the radio through a simulated day of use, 60 runs with random part values. All 60 pass.
- **On real hardware:** not yet. A separate test program checks each part (sound, microphone, sense wires, Wi-Fi, the power latch) on the bare modules first.

## Not done yet

- Updates over Wi-Fi with a fallback copy, so the radio never has to be opened again. Until that works the board stays out of the radio.
- "Hey Proton".
- Alarms run from my home server, with a copy kept on the radio.
- Checks on the real radio: the button presses, the band sensing, the sound level.
