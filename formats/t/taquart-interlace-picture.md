---
id: taquart-interlace-picture
name: "Taquart Interlace Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["tip"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Taquart Interlace Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["taquart"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Taquart Interlace Picture

Taquart Interlace Picture is a graphics format for the Atari line of computers.

## How to recognise it

`.tip` files begin with ASCII "`TIP`".

Names other tools give it: `Taquart Interlace Picture bitmap`.

## Versions and variants

RECOIL accepts version 1.0 only. TipConv calls it "TIP 0.1".

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |
| TipView (Atari) | shows pictures on the Atari itself; comes with TipTools |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [TipTools](https://github.com/epi/TipTools)

## Documentation

- [TipTools](https://github.com/epi/TipTools): programs that make and show the files

## Samples

- [dexvert samples: taquart](https://sembiance.com/fileFormatSamples/image/taquart/)

## Original software

- [TipTools](https://github.com/epi/TipTools): TipConv writes the files on any computer with Java

## Related formats

- [HIP](../h/hard-interlace-picture.md): TipConv writes this format as well

## Technical specification

Low byte first. The width is at 5, up to 160, and the height at 6, up to 119. The length of one frame is at 7. Three frames with 4 bits for each pixel follow: two for brightness and one for colour. The Atari shows the two brightness frames in turn, and the colour is mixed into both. From [RECOIL's `recoil.fu`, line 17864](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17864).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Taquart_Interlace_Picture), CC0
- [recoil: `recoil.fu` line 17864](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17864)
- <https://github.com/epi/TipTools>
