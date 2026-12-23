---
id: spectrum-512
name: "Spectrum 512 (SPU, SPC, SPS)"
also_known_as: []
kinds: ["raster"]
extensions: ["spu", "spc", "sps"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["spectrum512U", "spectrum512C", "spectrum512S"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Spectrum 512 (SPU, SPC, SPS)

No description yet.

## How to recognise it

Names other tools give it: `Spectrum 512/4096 :spu:`, `Spectrum 512 compressed`, `deark: spectrum512c (Spectrum 512 Compressed)`, `Spectrum 512 (Compressed) :spc:`, `Spectrum 512 compressed/smooshed bitmap`, `deark: spectrum512s (Spectrum 512 Smooshed)`, `Spectrum 512 (Smooshed) :sps:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| netpbm sputoppm | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: spectrum512U](https://sembiance.com/fileFormatSamples/image/spectrum512U/)
- [dexvert samples: spectrum512C](https://sembiance.com/fileFormatSamples/image/spectrum512C/)
- [dexvert samples: spectrum512S](https://sembiance.com/fileFormatSamples/image/spectrum512S/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the plugin covers .spu and .spc, not .sps

## Sources

- Date: no source
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 713
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/spectrum512U.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/spectrum512U.js)
- [dexvert: `src/format/image/spectrum512S.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/spectrum512S.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 420
- `sources/p3/plug/pillow-netpbm` (survey file; public link needed) (format.py)
