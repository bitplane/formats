---
id: tim2
name: "TIM2"
also_known_as: []
kinds: ["texture"]
extensions: ["tm2"]
mime_types: []
platforms: ["PlayStation"]
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "TIM2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tim2", "tim2TXC"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# TIM2

TIM2 is an image and texture format associated with the PlayStation 2, and related game consoles.

See also [TIM](../t/tim-playstation-graphics.md).

## How to recognise it

A TIM2 file begins with ASCII "`TIM2`".

Names other tools give it: `TIM2 PlayStation2 bitmap`, `TIM PS2 :tim2:`, `image:DigitalWorks.Tim2Format`, `TIM PS2 :txc:`, `WWE SmackDown vs. Raw (SVR) series Textures Container`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| wuimg | decodes the picture |
| gameextractor | separate converter |
| GARbro | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (partial support)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Rainbow](https://github.com/marco-calautti/Rainbow/)
- [Tim2bmp Converter Tool](https://www.romhacking.net/utilities/661/)

## Documentation

- [XentaxWiki: TM2 TIM2](http://wiki.xentax.com/index.php/TM2_TIM2)
- [OpenKh: TM2 (PlayStation 2 texture format)](https://openkh.dev/common/tm2.html)

## Samples

- [dexvert samples: tim2](https://sembiance.com/fileFormatSamples/image/tim2/)
- [dexvert samples: tim2TXC](https://sembiance.com/fileFormatSamples/image/tim2TXC/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TIM2), CC0
- [dexvert: `src/format/image/tim2.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tim2.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 418
