---
id: amos-picture-bank
name: "AMOS Picture Bank"
also_known_as: ["Pac.Pic.", "AMOS Picture Packer"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["abk", "bin"]
mime_types: []
platforms: ["Amiga"]
developers: ["François Lionet", "Europress Software"]
first_released: "1990"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "AMOS Picture Bank"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amosPicture", "amosPicturePacker"]
opened_by: "library"
status: researched
needs: []
---

# AMOS Picture Bank

AMOS Picture Bank (also called AMOS Pac.Pic.) is a raster graphics format associated with AMOS. See [AMOS BASIC tokenized file](https://fileformats.archiveteam.org/wiki/AMOS_BASIC_tokenized_file) for more information about AMOS.

It is a subtype [AMOS Memory Bank](https://fileformats.archiveteam.org/wiki/AMOS_Memory_Bank), identified by the name "`Pac.Pic.`". It may appear in a file by itself, or be contained in [AMOS BASIC tokenized file](https://fileformats.archiveteam.org/wiki/AMOS_BASIC_tokenized_file) or [AMOS AmBs](https://fileformats.archiveteam.org/wiki/AMOS_AmBs) format.

It is not the same as [AMOS Sprite Bank](../a/amos-sprite-bank.md) or [AMOS Icon Bank](../a/amos-icon-bank.md). Internally, it is similar to [STOS packed screen](../s/stos-packed-screen.md).

## How to recognise it

Files begin with `AmBk` and have `Pac.Pic.` at offset 12. The extension is `.abk`, as for other AMOS banks.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Bank with a screen header | 1990 | Holds the colours and the screen mode | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c) |
| Bank without a screen header | 1990 | Only the picture; the colours are missing | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c) |
| Without the bank header | not found | Starts directly with one of the other headers; see below | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AMOS_Picture_Bank) |

### Without the bank header

Pictures packed by AMOS's Picture Packer can also be saved without the header that AMOS puts on its data banks. dexvert gives such files the extension `.bin`.

- With a screen header, the file starts `12 03 19 90` and holds the colours.
- Without one, it starts directly with a picture header, `06 07 19 63`. It has no colours; a program has to guess them or show grey. [STOS packed screens](../s/stos-packed-screen.md) start the same way.

From [deark's source](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c). deark and abydosconvert both open these files; deark refuses pictures with an odd number of bit planes.

## What opens it

| Program | What it does |
|---|---|
| [amos-abk](https://pypi.org/project/amos-abk/) (Pillow plugin) | reads |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| abydosconvert | decodes the picture |
| dumpamos | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [amosbank](https://github.com/dschwen/amosbank)
- [amostools](https://github.com/kyz/amostools)

## Documentation

- [AMOS Pac.Pic. format](https://www.exotica.org.uk/wiki/AMOS_Pac.Pic._format)
- [AMOS:Picture Bank format](http://www.amigacoding.com/index.php/AMOS:Picture_Bank_format)
- [deark: `modules/abk.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c)

## Samples

- <http://cd.textfiles.com/globalamiga/Development/Programming/AMOS_PRO/Pictures/>
- [Amos.Abk](http://cd.textfiles.com/amospd/Sprites/Amos.Abk)
- [piccy.abk](http://cd.textfiles.com/amospd/076-100/APD082/piccy.abk)
- [Available_For.Abk](http://cd.textfiles.com/amospd/001-025/APD022/Extra_Bits/Available_For.Abk)
- [dexvert samples: amosPicture](https://sembiance.com/fileFormatSamples/image/amosPicture/)
- [dexvert samples: amosPicturePacker](https://sembiance.com/fileFormatSamples/image/amosPicturePacker/)

## Original software

None recorded yet.

## Related formats

- [STOS packed screen](../s/stos-packed-screen.md): similar packing on the Atari ST
- [AMOS Sprite Bank](../a/amos-sprite-bank.md): small pictures, in a different layout

## Technical specification

From deark's source. Numbers are big-endian.

- 20 bytes: `AmBk`, bank number (2 bytes), other fields, and the name `Pac.Pic.` at offset 12
- 90 bytes, optional: screen header, starting `12 03 19 90`. It has the screen's width at 4, height at 6, mode at 20, number of colours at 22, bit planes at 24 and 32 colours at 26, 2 bytes each
- 24 bytes: picture header, starting `06 07 19 63`. It has the width in bytes at 8, the height at 10 (in blocks), lines per block at 12, bit planes at 14, and two offsets at 16 and 20

The picture is packed into three streams: picture bytes, bits that say when to take a new byte, and bits that say when to take new bits for that. Bytes run down each block before moving right.

### Without the bank header

The same screen and picture headers as above, without the first 20 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/AMOS_(programming_language)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AMOS_Picture_Bank), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 27
- [dexvert: `src/format/image/amosPicture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/amosPicture.js)
- [deark: `modules/abk.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AMOS Picture Bank`
- Date of Without the bank header: [Wikipedia: AMOS](https://en.wikipedia.org/wiki/AMOS_(programming_language)) (the year AMOS came out)
- [dexvert: `src/format/image/amosPicturePacker.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/amosPicturePacker.js)
