---
id: prestel-frame
name: "Prestel and CEPT-3 videotex frame"
also_known_as: ["Videotex", "Viewdata", "CEPT-3", "VTX", "PST", "CPT"]
kinds: ["text or character art"]
extensions: ["vtx", "bin", "pst", "cpt"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "<=1992"
date_basis: "sourced limit: frames in the package of PrestelView"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Prestel and CEPT-3 videotex frame

Saved pages of Prestel and similar services. They brought text and simple pictures from a large computer over the telephone line to a television or terminal, before the web. The pictures are made of small blocks, as in teletext, which uses the same characters.

## How to recognise it

There is no mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PrestelView (Amiga) | shows the frames |
| ppmtovtx (Amiga) | writes them from a picture, as raw data or as `.vtx` |
| vtx.datatype (Amiga) | lets Amiga programs load Viewdata frames with the ending `.cpt`, and those of PrestelView with the ending `.pst` |

## Documentation

- [ppmtovtx 1.3](https://aminet.net/package/gfx/pbm/ppmtovtx) at Aminet: the screen, and the two kinds of file
- [vtx.datatype 1.6](https://aminet.net/package/util/dtype/vtx_dt) at Aminet: the endings and how frames are told apart
- [PrestelView 3.4](https://aminet.net/package/gfx/show/PstView34) at Aminet: what the frames are, and the list of files

## Samples

- [PrestelView 3.4](https://aminet.net/package/gfx/show/PstView34): 31 frames in the folder `Frames` of the package

## Original software

- [PrestelView 3.4](https://aminet.net/package/gfx/show/PstView34) (1997) at Aminet
- [MtA](https://archive.org/details/mta_20231121), a videotex terminal for the Amiga, at the Internet Archive

They were not run for this page, and the packages were not unpacked.

## Related formats

- [Teletext (raw page / T42 packets)](../t/teletext.md): pages with the same characters, sent with a television signal

## Technical specification

A frame is a screen of 24 rows with 40 characters. A character is a letter, a block for drawing or a command that changes the colour. There are 8 colours with black. A block has 2 x 3 parts, so the whole screen has 80 x 72 parts. The first row usually shows the page number and the name of the service.

There are two ways to store a frame, by the readme of ppmtovtx:

| Kind | Ending there | What it is |
|---|---|---|
| raw | `.bin` | the characters of the screen, one after another |
| with escape codes | `.vtx` | the same with its commands written behind the byte ESC |

A raw frame of 40 x 24 characters has 960 bytes. The frames in the package of PrestelView have no ending and are 460 to 1,680 bytes long. So nearly all of them must be the second kind. Only `Beach.Supertex` has exactly 960 bytes and may be raw. This comes from the sizes alone.

## Open questions and notes

- The names of the frames suggest that some come from other terminals, such as `Beach.MtA`, `Beach.RubyView` and `Beach.Supertex`. How these differ isn't known

## Sources

- Date: the frames in [PrestelView 3.4](https://aminet.net/package/gfx/show/PstView34) are dated 25 June 1992
- [ppmtovtx 1.3](https://aminet.net/package/gfx/pbm/ppmtovtx)
- [vtx.datatype 1.6](https://aminet.net/package/util/dtype/vtx_dt)
