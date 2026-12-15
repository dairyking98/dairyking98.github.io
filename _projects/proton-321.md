---
layout: single
title: PROTON 321
description: A Proton 320 clock radio, recapped, with a hidden board that adds a Wi-Fi player on the AM button. Board ordered, not built yet.
header:
  teaser: /assets/img/2026/proton/rev-i-angled.jpg
importance: 2
category: electronics
---

**Status: on the bench.** The radio is recapped and its connection points are checked. Five boards are ordered and on their way. Nothing has been built, so nothing on this page is proven yet.

Diary posts: [PROTON 321: a hidden network player for a Proton 320 clock radio](/blog/2026/proton-321/), [From a service manual to a simulated radio](/blog/2026/proton-320-service-manual-to-simulation/)

The ESP32 program, with diagrams and what comes out of the speaker: [PROTON 321: the software](/projects/proton-321/software/)

{% include figure image_path="assets/img/2026/proton/proton-320-as-found.jpg" alt="Proton 320 clock radio with a Goodwill price sticker" caption="The radio as I found it, before the recap." %}

## The radio

The Proton 320 came out in the early 1980s and was sold as a luxury clock radio. It cost about $100 when ordinary clock radios cost about $25. It is all black, heavy, with a built-in transformer, and has a blue-green fluorescent display, two alarms, an alarm that fades in, a display that dims in the dark, and separate bass and treble. A 4 inch speaker gives it more bass than you expect from a clock radio. It was made in Taiwan.

I found mine in a thrift store. It looked cool, so I bought it and started reading about it. It wasn't playing well, and the cause turned out to be old capacitors, so I recapped it. Once that was done I had an idea: put my own radio station on it, without cutting into it, while keeping the analog parts and everything the radio already does.

## The recap (December 12, 2026)

- All 30 electrolytic capacitors replaced in four stages, with the radio switched on after each stage.
- Every old part measured on an LCR meter as it came out: 6 dead or bad, 6 worn, 18 still fine.
- The left side of the display had been dim. It was even after the first stage, where the clock supply capacitor measured 21 µF instead of 47. I can't prove that was the cause.
- New dial lamp.
- Still to do: clean the switches, replace the crumbling foam behind the buttons, and swap R807 for a 1 watt part. R807 feeds the clock all the time and had browned the board around it. Other 320 owners report the same marks.

## What the board does

- **FM:** unchanged. The board is switched off completely.
- **AM, first press:** a Wi-Fi music player (internet radio, or a music server at home). Later, a voice assistant that answers to "hey Proton".
- **AM, second press:** the real AM radio, also with the board switched off.
- It can switch the radio on and off by imitating short presses of the radio's own ON and OFF buttons. So the radio's own buttons keep working as before.
- A shutdown command hands back to real AM and switches the board off completely. Unpowered, the board leaves the radio as it was. It comes back on the next ON press or a tap to FM and back.
- It sets itself up from its own Wi-Fi hotspot and needs no account, app or server, so somebody else could build one.

{% include figure image_path="assets/img/2026/proton/flow-band-button.png" alt="Flowchart of the band button" caption="What the band button does. Dashed boxes are the voice part, not written yet." %}

## Rules I set

- No changes to the housing.
- Solder only to pads that are already on the radio's board. Nothing gets cut or lifted.
- If the board dies, the radio is a normal Proton 320 again.

## The board

{% include figure image_path="assets/img/2026/proton/rev-i-angled.jpg" alt="PROTON 321 rev I with its parts" caption="Rev I with its parts. 3D render, not a photo. The ESP32 and audio board plug into the empty rows." %}


- 73 x 72 mm, two layers, ordinary through-hole parts, curved copper like old hand-taped boards.
- An ESP32-S3 module, a small I2S audio board, a MEMS microphone, a 5 V converter and one relay.
- Nine wires to the radio: power and ground, the 14 V supply, the band switch, the AM stage (to quiet it while the player runs), the audio input, and the ON and OFF buttons.
- Nine versions (A to I) in two days. Rev H was nearly ordered, until we found that the radio's own OFF button could not switch the radio off after a voice command had switched it on. Rev I fixes that.
- Designed with Claude, an AI assistant, which did the board drawing and the simulations.

{% include figure image_path="assets/img/2026/proton/wiring.png" alt="Wiring diagram, radio to board" caption="The nine wires. Red goes through the relay, green presses the radio's buttons. Click for full size." %}

{% include figure image_path="assets/img/2026/proton/rev-a-vs-rev-i.jpg" alt="Rev A next to rev I" caption="Rev A, the first try, next to rev I." %}

{% include figure image_path="assets/img/2026/proton/flow-history.png" alt="Timeline from rev A to the order" caption="Two days, start to order." %}

{% include figure image_path="assets/img/2026/proton/rev-i-angled-back.jpg" alt="Back of the rev I board" caption="The back, with the wire list and a signature for whoever opens the radio next." %}

## Schematic

The KiCad sheet now has every connection drawn as a wire. Only the ESP32, the radio plug and the microphone plug connect by name, as usual for modules. KiCad confirms that it matches the ordered board exactly: same parts, same connections.

{% include figure image_path="assets/img/2026/proton/schematic-rev-i.png" alt="KiCad schematic of rev I, wired" caption="The KiCad sheet. Click for full size, or get the <a href='/assets/img/2026/proton/schematic-rev-i.pdf'>PDF</a>." %}

The same circuit in five easier pieces. Blue = wires to the radio, orange = ESP32 pins.

{% include figure image_path="assets/img/2026/proton/wired-power.png" alt="Schematic part 1: power" caption="1. Power: an AM press starts the board, the ESP32 keeps it on." %}

{% include figure image_path="assets/img/2026/proton/wired-sense.png" alt="Schematic part 2: sense" caption="2. Sense: is the radio on, is AM selected." %}

{% include figure image_path="assets/img/2026/proton/wired-buttons.png" alt="Schematic part 3: ON and OFF presses" caption="3. Pressing the radio's own ON and OFF." %}

{% include figure image_path="assets/img/2026/proton/wired-audio.png" alt="Schematic part 4: audio and relay" caption="4. Audio and relay: the stream goes in, the AM stage goes quiet." %}

{% include figure image_path="assets/img/2026/proton/wired-esp32.png" alt="Schematic part 5: ESP32 and microphone" caption="5. ESP32-S3, microphone and audio board straps." %}


## Simulation with the real software

The board's own software runs inside a circuit simulation of the board and the radio, deciding every 10 ms from the simulated voltages. One simulated day of use (switching on and off by hand and by voice, FM, AM, real AM, an ESP32 restart, a power cut), 60 runs with random part values: all 60 pass all 14 checks. Then alarms and sound levels, below. How the circuit got from the service manual into the simulator: [From a service manual to a simulated radio](/blog/2026/proton-320-service-manual-to-simulation/).

{% include figure image_path="assets/img/2026/proton/cosim-day.png" alt="Chart of one simulated day" caption="One simulated day. Click for full size." %}

**Watch the day play out:** <a href="/assets/proton/simulated-day.html">the simulated day as an animation</a>. A drawn radio shows its buttons being pressed, the band button and the board's lights, with the traces running underneath. Drag the traces to jump around. It is made from the same simulation by one command, so it updates whenever the design does.

**And one I can play with.** On my home server there is also a live version of the same simulation, where I am the one pressing the buttons. Every one-finger control works: ON, OFF, SNOOZE, SLEEP, the band button, the four alarm buttons, the SET switch with UP and DOWN, all four knobs, pulling the plug and the 9 V battery. The board's real software makes its decisions as I go, and time can run 10 or 50 times faster to get to an alarm. The sound is simulated too: the browser works out the radio's own volume, tone and amplifier circuit for every sample, clipping included, and plays it. Real AM comes from a public shortwave receiver somewhere in the Americas tuned by the dial, and FM from real stations near it. It needs the server, so it is not on this site; this is what it looks like.

{% include figure image_path="assets/img/2026/proton/live-radio.png" alt="The live simulated radio: drawn PROTON 321 with its buttons, knobs and top panel, and the add-on board's lights" caption="The live simulation, playing the network stream after a press of ON." %}

### Alarms

Eleven alarm situations, each run with a fast and a slow-starting ESP32. 54 of 56 checks pass:

- A radio alarm on AM1 switches the radio on and the network plays, with real AM held quiet.
- If the Wi-Fi or the station is down, the relay opens after the chime and **real AM wakes me** instead of silence.
- An alarm after "hey Proton, turn off" the night before still plays. It is not left silent.
- On FM, an alarm plays FM and the board stays off.
- An alarm also wakes the board when it was asleep.
- Snooze stops it, and it comes back and plays again.
- The radio's own OFF button, or "turn off" by voice, ends a ringing alarm, and it stays off.
- A buzzer alarm is left alone: no presses, no relay.
- When the sleep timer runs out, the radio goes off and the board goes quiet but stays ready.

The two that don't pass are a decision, not a fault. Real AM (AM2) isn't remembered once the radio is off. So if I go to sleep on real AM, the alarm wakes me with the network radio. I haven't decided yet whether that is what I want.

### Power cuts

The clock keeps its time through a short power cut on what is left in the radio's big smoothing capacitor, C812, unless the 9 V backup battery is fitted. An awake board drains that capacitor much faster. With the radio off on AM, the clock forgets after about half a second instead of about 3 seconds. With the radio switched on, a stock 320 only manages a quarter of a second anyway. The fix would be the 9 V backup battery, which keeps the time and alarms through any cut. I don't mind setting the clock again after a power cut, so mine goes without. After a cut, the radio comes back off, just like a stock 320, and the board comes back by itself, ready for "hey Proton".

### Sound levels

How loud the stream is against the radio's own stations, for each software level and volume knob position:

{% include figure image_path="assets/img/2026/proton/levels.png" alt="Chart of speaker power against volume knob position" caption="Solid: the stream at five software levels. Dashed: FM and AM, at levels I still have to measure." %}

At the software's default level (33%) the stream comes out louder than FM: about 6 dB above a loud FM station and 15 dB above a quiet one. Around 6 to 17% it matches FM, so the default should come down to about 10 to 15%. At 33% the amplifier also starts to clip from about 80% of the volume knob, which a lower default avoids too. Turning the level down in software costs nothing audible: the audio board's noise stays about 90 dB below the music even then. The level can be set on the radio's web page, so I'll match it to FM by ear once it's built.

## Tests on the real radio (December 13, 2026)

Before ordering, I measured each of the nine connection points with the radio running:

- Supply and 14 V rail where the simulation expected them.
- The band switch line shows AM and drops away on FM.
- The AM stage and the audio point read as expected.
- A 20 Ω resistor across the OFF line switched the radio off, and it stayed off. A resistor across the ON line switched it back on, and it stayed on. The radio's own OFF button still worked afterwards.

All nine points passed, so I ordered five boards from JLCPCB.

## Not done yet

- No board built. The ESP32 and the audio board arrive later this month.
- The player software runs only in an emulator so far, and its decision part inside the circuit simulation. "Hey Proton" is not written.
- Not known yet: whether Wi-Fi adds noise to the sound. Alarms, sleep and sound levels are simulated, not tried.
- AM is weak on this radio. So far I have only tried it in my garage, which is full of chargers and LED lamps.
