---
id: micro-illustrator
name: "Micro Illustrator"
also_known_as: []
kinds: ["raster"]
extensions: ["mil"]
mime_types: []
platforms: ["Commodore 64, Atari 8-bit"]
developers: []
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Micro Illustrator"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mil", "microIllustrator"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Micro Illustrator

Pictures from Micro Illustrator, a paint program for the Commodore 64 and 8-bit Atari computers. The `.mil` files here come from the Commodore version.

## How to recognise it

Plain `.mil` files are exactly 10,022 bytes long. Packed ones can have any size. There is no signature.

Names other tools give it: `Micro Illustrator Uncompressed :mil:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes plain and packed `.mil` files, and Atari pictures (`.mic`) |
| XnView | named in its format list, depth unknown |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found for the file format. RECOIL's source is the only description.

- [A photo of the package](https://www.flickr.com/photos/loguidice/6793492013/in/photostream/)

## Samples

- [dexvert samples: mil](https://sembiance.com/fileFormatSamples/image/mil/)
- [dexvert samples: microIllustrator](https://sembiance.com/fileFormatSamples/image/microIllustrator/)

## Original software

- [Micro Illustrator for Atari](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Micro%20Illustrator), including a 1983 cartridge from Chalk Board that needs the PowerPad tablet

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

- **Commodore 64, `.mil`:** a normal 160×200 multicolour screen. Byte 7 says how it is stored: 0 plain, 1 or 2 packed. In a plain file the header is 22 bytes long.
- **Atari, `.mic`:** 40 bytes per row, 160 pixels of four colours, usually 192 rows. There is no header. Some files have four or five colours at the end.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Micro_Illustrator>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Micro_Illustrator), CC0
- [recoil: `recoil.fu` line 16879](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16879)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 274
- [dexvert: `src/format/image/microIllustrator.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/microIllustrator.js)
