---
id: amos-picture-bank
name: "AMOS Picture Bank"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["abk"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "AMOS Picture Bank"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amosPicture"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# AMOS Picture Bank

AMOS Picture Bank (also called AMOS Pac.Pic.) is a raster graphics format associated with AMOS. See [AMOS BASIC tokenized file](https://fileformats.archiveteam.org/wiki/AMOS_BASIC_tokenized_file) for more information about AMOS.

It is a subtype [AMOS Memory Bank](https://fileformats.archiveteam.org/wiki/AMOS_Memory_Bank), identified by the name "`Pac.Pic.`". It may appear in a file by itself, or be contained in [AMOS BASIC tokenized file](https://fileformats.archiveteam.org/wiki/AMOS_BASIC_tokenized_file) or [AMOS AmBs](https://fileformats.archiveteam.org/wiki/AMOS_AmBs) format.

It is not the same as [AMOS Sprite Bank](../a/amos-sprite-bank.md) or [AMOS Icon Bank](../a/amos-icon-bank.md). Internally, it is similar to [STOS packed screen](../s/stos-packed-screen.md).

## How to recognise it

Files begin with ASCII "`AmBk`", and have "`Pac.Pic.`" at offset 12.

Names other tools give it: `AMOS Picture Bank`, `deark: abk (AMOS Memory Bank)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| abydosconvert | decodes the picture |
| dumpamos | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [amosbank](https://github.com/dschwen/amosbank)
- [amostools](https://github.com/kyz/amostools)
- [deark](https://entropymine.com/deark/)

## Documentation

- [AMOS Pac.Pic. format](https://www.exotica.org.uk/wiki/AMOS_Pac.Pic._format)
- [AMOS:Picture Bank format](http://www.amigacoding.com/index.php/AMOS:Picture_Bank_format)

## Samples

- <http://cd.textfiles.com/globalamiga/Development/Programming/AMOS_PRO/Pictures/>
- [Amos.Abk](http://cd.textfiles.com/amospd/Sprites/Amos.Abk)
- [piccy.abk](http://cd.textfiles.com/amospd/076-100/APD082/piccy.abk)
- [Available_For.Abk](http://cd.textfiles.com/amospd/001-025/APD022/Extra_Bits/Available_For.Abk)
- [dexvert samples: amosPicture](https://sembiance.com/fileFormatSamples/image/amosPicture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Some AMOS picture files omit the bank header, so they start with a screen header or a picture header. Those that start with a picture header are difficult to distinguish from raw [STOS packed screen](../s/stos-packed-screen.md) format, as both formats start with the same signature bytes: (hex) `06 07 19 63`.

Any file without a screen header is presumably not portable, because the screen header is where the palette is defined.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/AMOS_(programming_language)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AMOS_Picture_Bank), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 27
- [dexvert: `src/format/image/amosPicture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/amosPicture.js)
