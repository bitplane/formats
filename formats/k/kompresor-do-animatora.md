---
id: kompresor-do-animatora
name: "Kompresor do Animatora"
also_known_as: ["Kompresor do grafiki z Animatora"]
kinds: ["animation"]
extensions: ["kpr"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["L.K. Avalon"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Kompresor do Animatora"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kpr"]
opened_by: "open tool"
status: researched
needs: []
---

# Kompresor do Animatora

The output of a small Polish tool from 1993, published by L.K. Avalon for the Atari 8-bit computers. Its name means "compressor for Animator graphics". It turns the frames of an animation into a set of tiles.

## How to recognise it

Not recorded yet.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: animation frames built from tiles, drawn side by side |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The tool's page on Atari Online](http://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Kompresor%20do%20grafiki%20z%20Animatora), in Polish
- [Manual of Animator](http://atarionline.pl/biblioteka/materialy_ksiazkowe/Animator.djvu), in Polish; not opened, cited by RECOIL's source

## Samples

- [dexvert samples: kpr](https://sembiance.com/fileFormatSamples/image/kpr/)

## Original software

- Kompresor do grafiki z Animatora (1993), on the [Atari Online page](http://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Kompresor%20do%20grafiki%20z%20Animatora). It writes the format.

## Related formats

None recorded yet.

## Technical specification

From RECOIL:

| Offset | Field |
|---|---|
| 0 | 6-byte Atari program header with the load address |
| 8 | number of frames |
| 9 | width in tiles |
| 10 | height in tiles |
| 11 | tile numbers, 1 byte each, frame by frame, row by row |
| after those | tile pictures, 8 bytes each |

A tile is 4 × 8 pixels with 2 bits per pixel, one byte per row, the leftmost pixel in the highest bits. There can be 256 different tiles.

## Open questions and notes

- The manual gives the order as width, height, frames. RECOIL's author found that real files have the frames first.
- The colours are not in the file. RECOIL shows four fixed greys.
- The ArchiveTeam wiki says Atari ST. The tool is for the 8-bit Atari.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Kompresor_do_Animatora>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kompresor_do_Animatora), CC0
- [recoil: `recoil.fu` line 18777](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18777)
- [Atari Online](http://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Kompresor%20do%20grafiki%20z%20Animatora)
