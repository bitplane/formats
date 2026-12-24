---
id: computereyes
name: "ComputerEyes"
also_known_as: []
kinds: ["raster"]
extensions: ["ce1", "ce2", "ce3"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Digital Vision"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: "ComputerEyes"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["computerEyes"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# ComputerEyes

Pictures taken from a video signal with ComputerEyes, a device by Digital Vision. This format is from the kind for the Atari ST.

## How to recognise it

The files start with `EYES` and a zero byte. The byte after that is 0, 1 or 2.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| CE1 | not found | 320 × 200 pixels in colour; 192,022 bytes | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14485) |
| CE2 | not found | 640 × 200 pixels in colour; 256,022 bytes | as above |
| CE3 | not found | 640 × 400 pixels in grey; 256,022 bytes | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: colour at 320 by 200, and larger modes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Article on ComputerEyes](http://www.digital-vision-inc.com/productCEAtari.htm)
- [Computer Eyes v1.12](https://atariage.com/forums/topic/199797-computereyes-color-question/?do=findComment&comment=2552339)
- [Computer Eyes v2.0](http://www.atarimania.com/utility-atari-400-800-xl-xe-computereyes_18526.html)
- [Atari-Forum Wiki: ComputerEyes Raw Data](https://temlib.org/AtariForumWiki/index.php/ComputerEyes_Raw_Data_file_format): the header and the order of the pixels

## Samples

- [dexvert samples: computerEyes](https://sembiance.com/fileFormatSamples/image/computerEyes/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The header has 22 bytes. The pixels are stored column by column, from top to bottom. CE1 has three whole pictures one after another, for red, green and blue, with 6 bits in each byte. CE2 has 2 bytes for each pixel, with 5 bits for each colour. CE3 has one byte for each pixel, from 0 to 191.

The header, by the Atari-Forum Wiki (high byte first): `EYES`; the kind (0 for CE1, 1 for CE2, 2 for CE3); the settings for brightness, contrast, red, green and blue (0 to 191 each); three numbers with no known meaning. After `EYES` every field has 2 bytes.

| Kind | Pixels | File size |
|---|---|---|
| CE1 | 320 × 200 | 192,022 |
| CE2 | 640 × 200 | 256,022 |
| CE3 | 640 × 400 | 256,022 |

In CE2, red is in bits 10 to 14, green in 5 to 9 and blue in 0 to 4. In CE3 each column has first its even rows (0, 2, 4, …) and then its odd ones. Its values are red, green and blue of 6 bits added together, without a division by 3.

## Open questions and notes

- The ArchiveTeam wiki gives 1984 as the date. That is when [Digital Vision](http://www.digital-vision-inc.com/products.htm) started selling ComputerEyes for the Apple II; the kind for the Atari ST came later.
- The wiki says that the maker's manual doesn't mention these files: `CE.PRG` writes them if the Alternate key is held down while clicking Save.

## Sources

- Date: [Wikipedia: Atari ST](https://en.wikipedia.org/wiki/Atari_ST) (the computer came out in 1985)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ComputerEyes), CC0
- [recoil: `recoil.fu` line 14485](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14485)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 96
- [Article on ComputerEyes](http://www.digital-vision-inc.com/productCEAtari.htm)
- [Computer Eyes v1.12](https://atariage.com/forums/topic/199797-computereyes-color-question/?do=findComment&comment=2552339)
- [Computer Eyes v2.0](http://www.atarimania.com/utility-atari-400-800-xl-xe-computereyes_18526.html)
- [Atari-Forum Wiki: ComputerEyes Raw Data](https://temlib.org/AtariForumWiki/index.php/ComputerEyes_Raw_Data_file_format)
