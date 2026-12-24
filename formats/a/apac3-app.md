---
id: apac3-app
name: "Apac3 APP"
also_known_as: ["Any Point Any Color", "APAC", "APACVIEW picture"]
kinds: ["raster"]
extensions: ["app", "aps", "ils"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Apac3 APP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["apac3App"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Apac3 APP

Apac3 APP is a graphics file format for the Atari 8-bit computers.

## How to recognise it

Files start with `S101`, the mark of the packing program SFDN. The next two bytes give the unpacked length.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.app` | not found | 80 × 192 pixels in 256 colours, made of two pictures shown in turn; 15,872 bytes when unpacked | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.aps` | not found | 80 × 96 pixels in 256 colours, one picture; 7,720 bytes when unpacked | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: four kinds packed with SFDN |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeApp`, `DecodeAps` and `SfdnStream`
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIls`

## Samples

- [dexvert samples: apac3App](https://sembiance.com/fileFormatSamples/image/apac3App/)

## Original software

None recorded yet.

## Related formats

- [AP*](../a/ap.md): the same pictures without packing

## Technical specification

From RECOIL's source. After the 6 bytes above come 16 bytes with a table of differences, then from offset 22 a stream of bits. The bits are taken from the highest down. The first 4 bits are the first value. Each code then picks a table entry, which is subtracted from the last value, and the lower 4 bits of the result are the next value. A code is a number of bits 1 (up to 7), a 0, and one more bit; the entry is 2 × that number + the last bit. The first of two values is the upper half of a byte.

Unpacked, a row has 40 bytes with 80 values of 4 bits, the upper half first. Some rows hold 16 brightness levels and others 16 colours. The computer shows them on alternate lines, so the eye mixes them into 256 colours.

- `.aps`: rows of colour and of brightness take turns, starting with colour.
- `.app`: the first 7,680 bytes are 192 rows of brightness and 7,680 bytes from 8,192 on are 192 rows of colour. The first picture shows the even rows of brightness (from 0) on even lines, with the odd rows of colour on odd lines. The second shows the even rows of colour on even lines, with the odd rows of brightness on odd lines.

`.ils` files are packed in the same way. RECOIL's list connects them with a program called APACVIEW. Unpacked they have 15,360 bytes and are read like `.app`, but the 192 rows of colour begin at 7,680 instead of 8,192.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Apac3_APP), CC0
- [recoil: `recoil.fu` line 17848](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17848)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeApp`, `DecodeAps`, `SfdnStream`
