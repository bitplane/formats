---
id: anycubic-photon-workshop
name: "Anycubic Photon Workshop slice file"
also_known_as: ["PWS", "PWMX", "PW0IMG", "ANYCUBIC"]
kinds: ["raster"]
extensions: ["pws", "pw0", "pwx", "dlp", "dl2p", "pwmx", "pmx2", "pwmb", "px6s", "pwmo", "pm3n", "pm4n", "pwms", "pwma", "pmsq", "pm3", "pm3m", "pm3r", "pm5", "pm5s", "m5sp", "pwc", "pw0img"]
mime_types: []
platforms: ["Windows"]
developers: ["Anycubic"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Anycubic Photon Workshop slice file

A print job for Anycubic's resin printers, written by the maker's program Photon Workshop. It holds one picture for each layer of the model, a small preview and the settings of the printer. The packed picture of one single layer also exists as a file of its own, `.pw0img`.

## How to recognise it

The first eight bytes are the text `ANYCUBIC`, padded with zeros to 12 bytes. The version follows as a 32-bit number: 1, or 515 to 518. A `.pw0img` file has no header.

## Versions and variants

The ending names the printer. The files differ in the version and in the packing of the layers.

| Ending | Printer (names from UVtools) |
| --- | --- |
| `.pws` | Photon, Photon S; the only one with the older packing |
| `.pw0` | Photon Zero |
| `.pwx` | Photon X |
| `.dlp`, `.dl2p` | Photon Ultra, Photon D2 |
| `.pwmo`, `.pm3n`, `.pm4n` | Photon Mono, Mono 2, Mono 4 |
| `.pwms`, `.pwma`, `.pmsq` | Photon Mono SE, Mono 4K, Mono SQ |
| `.pwmx`, `.pmx2` | Photon Mono X, Mono X2 |
| `.pwmb` | Photon Mono X 6K, M3 Plus |
| `.px6s` | Photon Mono X 6Ks |
| `.pm3`, `.pm3m`, `.pm3r` | Photon M3, M3 Max, M3 Premium |
| `.pm5`, `.pm5s`, `.m5sp` | Photon Mono M5, M5s, M5s Pro |
| `.pwc` | a machine of the user's own |

The later `.pwsz` is a ZIP archive and a format of its own, [Anycubic PWSZ](../a/anycubic-pwsz.md).

## What opens it

| Program | What it does |
|---|---|
| UVtools (C#) | reads and writes; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [UVtools: `AnycubicFile.cs`](https://github.com/sn4k3/UVtools/blob/4365bb9e7c453da66089fdf8385b85d1cc0f2064/UVtools.Core/FileFormats/AnycubicFile.cs): all tables, both packings and the endings of the printers.
- [UVtools: `PhotonWorkshop.bt`](https://github.com/sn4k3/UVtools/blob/4365bb9e7c453da66089fdf8385b85d1cc0f2064/Scripts/010%20Editor/PhotonWorkshop.bt): the same tables as a template for the program 010 Editor, by the same people.

The repository of UVtools has files for AI helpers (`AGENTS.md`, `CLAUDE.md`), and 24 of the last 300 commits are marked as written with one.

## Samples

None recorded yet.

## Original software

Photon Workshop, from Anycubic, for Windows.

## Related formats

None known.

## Technical specification

Low byte first. Lengths are in millimetres and times in seconds.

**File header:** 12 bytes `ANYCUBIC`, then 32-bit numbers: version, number of tables, and the file positions of the header table, the software table, the preview, the layer colour table (from version 515), the layer table and the extra table. Up to version 515 the position of the first layer picture follows. From 516 it is the position of the machine table and then that of the first layer picture. Version 517 adds the position of the model table, and 518 those of the sublayer table and of a second preview. A position of 0 means that the table is missing.

Every table but two begins with its name (12 bytes) and its length (32-bit). The layer colour table has neither, and the software table is built in its own way.

| Table | Contents |
| --- | --- |
| Header | floats: pixel size in micrometres, layer height, exposure, wait before the exposure, exposure of the bottom layers, number of bottom layers, lift height, lift speed, retract speed, volume in ml; 32-bit numbers: antialiasing level, width, height; floats: weight, price; 4 characters for the currency; 32-bit numbers: settings per layer on or off, print time, number and type of the transition layers. From 516 a 32-bit number for the advanced mode; from 517 two 16-bit numbers (grey, blur) and a 32-bit resin type; in 518 a 32-bit number for the intelligent mode |
| Preview | 32-bit width, 4 bytes with the letter `x`, 32-bit height, then the pixels, 2 bytes each, as RGB565. UVtools writes 224 × 168 |
| Second preview (518) | 32-bit width, two 16-bit background colours, 32-bit height, then the pixels as above. UVtools writes 320 × 190 |
| Layer colours | 32-bit switch for full grey, 32-bit number of greys, one byte for each grey, and a 32-bit number whose meaning isn't known |
| Layers | 32-bit number of layers, then 32 bytes for each: position and length of its data (32-bit), lift height, lift speed, exposure and layer height (floats), number of pixels that aren't black (32-bit), 4 unused bytes |
| Sublayers (518) | 32-bit number of layers, a 32-bit index, then 44 bytes for each: position, length and number of pixels that aren't black, and 32 unused bytes |
| Extra (from 516) | two groups, for the bottom layers and for the others: the 32-bit number 2, then lift height, lift speed and retract speed for the slow part and again for the fast part (floats) |
| Machine (from 516) | name (96 bytes), name of the layer format (16 bytes, `pw0img`), highest antialiasing level, property fields (32-bit), width, height and depth of the build space (floats), highest file version, background colour. In 518 also the pixel width and height in micrometres and the pixel size of the display |
| Software (from 517) | name (32 bytes), length 164 (32-bit), version (32), operating system (64), OpenGL version (32) |
| Model (from 517) | smallest and largest x, y and z (floats), supports on or off (32-bit), their density (float) |

**Layer pictures.** One grey value for each pixel, from the left, top row first. Runs go on across the ends of rows.

*Packing of all endings but `.pws`.* The upper 4 bits of a byte are the grey; times 17 it gives 0 to 255. If they are 0 or 15 (black or white), the length of the run has 12 bits: the lower 4 bits are the high part and the next byte is the low part. For every other grey the lower 4 bits are the length, 1 to 15. Nothing is added to a length. A `.pw0img` file holds only this data.

*Packing of `.pws`.* The picture is split into planes of one bit, as many as the antialiasing level in the header. Each plane covers the whole picture, and the next one begins with a new byte. In every byte the top bit says whether the pixels are on, and the lower 7 bits are the length of the run, with nothing added. UVtools never writes a run longer than 125. The planes aren't the bits of a number: the grey depends on how many planes have the pixel switched on. UVtools takes this count × (256 ÷ levels) − 1, and 0 if the pixel is off in all planes.

## Open questions and notes

- UVtools also contains code for a checksum (CRC-16) at the end of the layer data, but the line that writes it is switched off.
- UVtools' template gives the machine table two names of 96 bytes, its C# code only one. The page follows the code.

## Sources

- Date: no source
- [UVtools: `AnycubicFile.cs`](https://github.com/sn4k3/UVtools/blob/4365bb9e7c453da66089fdf8385b85d1cc0f2064/UVtools.Core/FileFormats/AnycubicFile.cs)
- [UVtools: `PhotonWorkshop.bt`](https://github.com/sn4k3/UVtools/blob/4365bb9e7c453da66089fdf8385b85d1cc0f2064/Scripts/010%20Editor/PhotonWorkshop.bt)
