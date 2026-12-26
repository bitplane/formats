---
id: prestel-frame
name: "Prestel and CEPT-3 videotex frame"
also_known_as: ["Prestel", "Videotex", "Viewdata", "CEPT-3", "CEPT T/CD 06-01 Profile 3", "VTX", "PST", "CPT", "CAR"]
kinds: ["text or character art"]
extensions: ["vtx", "bin", "pst", "cpt", "car"]
mime_types: []
platforms: ["Amiga", "BBC Micro", "ZX Spectrum"]
developers: ["Post Office Telecommunications"]
first_released: "1979"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: []
---

# Prestel and CEPT-3 videotex frame

Saved pages of Prestel, the service of the British post office, and of similar services in other countries. They brought text and simple pictures from a large computer over the telephone line to a television or terminal, before the web. The pictures are made of small blocks, as in teletext, which uses the same characters.

## How to recognise it

There is no mark. A frame with escape codes has only bytes below 128, and many of them are `1B` (ESC) with a byte from `40` to `5F` behind it. Such a file often begins with `0C`, which clears the screen (21 of the 31 frames in the package of PrestelView), or with ESC (8 of them). A raw frame has exactly 960 bytes and no ESC.

## Versions and variants

| Kind | Ending | What it is |
|---|---|---|
| raw | `.bin` | the 40 x 24 characters of the screen, one after another: 960 bytes |
| with escape codes | `.vtx`, `.cpt` | what the service sent: characters, and commands behind the byte ESC. The length varies |
| from Amiga terminals | `.pst` in one program, often none | the same with escape codes |
| carousel | `.car` | several frames joined in one file. vtx.datatype splits them at the byte `0C` |

The endings are those of ppmtovtx and vtx.datatype.

The codes are one of four profiles in a European standard. This one is Profile 3, also called CEPT-3.

## What opens it

| Program | What it does |
|---|---|
| PrestelView (Amiga, closed) | shows the frames that MtA, RubyView and Supertex saved. It knows all codes of Prestel except ESC `X` |
| ppmtovtx (Amiga, DOS, Windows; source code in the package) | writes them from a PPM picture, as raw data or as `.vtx` |
| vtx.datatype (AmigaOS 4) | lets Amiga programs load raw frames, frames with escape codes and carousels |

## Documentation

- [ETS 300 072](https://www.etsi.org/deliver/etsi_i_ets/300001_300099/300072/01_60/ets_300072e01p.pdf) (1990), "Videotex presentation layer data syntax", at ETSI: the standard, once CEPT T/TE 06-01. Tables 5, 6, 8 and 10 have the codes used here, and Annex C the profiles
- [CEPT Recommendation T/CD 06-01](https://en.wikipedia.org/wiki/CEPT_Recommendation_T/CD_06-01) at Wikipedia: which country used which profile
- [Micro Viewdata reference card](https://archive.org/details/micro-viewdata-reference-card) at the Internet Archive: the commands of a viewer and frame editor by Research Machines
- [How the VTX5000 modem for the ZX Spectrum works](https://damieng.com/blog/2026/prism-vtx5000-part-1/), with parts [2](https://damieng.com/blog/2026/prism-vtx5000-part-2/), [3](https://damieng.com/blog/2026/vtx5000-part-3-software-rom/) and [4](https://damieng.com/blog/2026/vtx5000-part-4-comms-routines/): a terminal for Prestel from the inside, which could also save frames to cassette
- [Manual of Linemaster](https://archive.org/details/SolidiskTechnology1985LinemasterPrestelAndTerminalSoftwareROM) (1985) at the Internet Archive: a terminal and frame editor for the BBC Micro, which kept each frame in a file named after its page number
- [ppmtovtx 1.3](https://aminet.net/package/gfx/pbm/ppmtovtx) at Aminet: the screen, and the two kinds of file
- [vtx.datatype 1.6](https://aminet.net/package/util/dtype/vtx_dt) at Aminet: the endings and how frames are told apart
- [PrestelView 3.4](https://aminet.net/package/gfx/show/PstView34) at Aminet: the guide `PstView_eng.doc` in the package says which terminals the frames come from

## Samples

- [PrestelView 3.4](https://aminet.net/package/gfx/show/PstView34): 31 frames of 460 to 1,680 bytes in the folder `Frames` of the package. `Beach.Supertex` (960 bytes) is a raw frame, the other 30 have escape codes. `Beach.MtA` and `Beach.RubyView` show the same page as two other terminals saved it
- [vtx.datatype 1.6](https://aminet.net/package/util/dtype/vtx_dt): the raw frame `testpage.bin` (960 bytes)

## Original software

- [PrestelView 3.4](https://aminet.net/package/gfx/show/PstView34) (1997) at Aminet
- [MtA](https://archive.org/details/mta_20231121), a videotex terminal for the Amiga, at the Internet Archive

They were not run for this page.

## Related formats

- [Teletext (raw page / T42 packets)](../t/teletext.md): pages with the same characters, sent with a television signal

## Technical specification

A frame is a screen of 24 rows with 40 characters. A character is a letter, a block for drawing or a command that changes the colour. There are 8 colours with black. A block has 2 x 3 parts, so the whole screen has 80 x 72 parts. The first row usually shows the page number and the name of the service.

By the standard, these bytes move the place where the next character goes, or do something to the whole screen:

| Byte | Name | What it does |
|---|---|---|
| `08` | APB | one place back |
| `09` | APF | one place forward |
| `0A` | APD | one row down |
| `0B` | APU | one row up |
| `0C` | CS | clears the screen |
| `0D` | APR | back to the start of the row |
| `11` | CON | shows the cursor |
| `14` | COF | hides the cursor |
| `1B` | ESC | begins a command of two bytes |
| `1E` | APH | to the top left corner |

The byte behind ESC is the command:

| Second byte | What it does |
|---|---|
| `40` to `47` | letters in black, red, green, yellow, blue, magenta, cyan, white |
| `48`, `49` | flashing, steady |
| `4A`, `4B` | end of a box, start of a box |
| `4C`, `4D` | normal size, double height |
| `4E`, `4F` | double width, double size |
| `50` to `57` | blocks in the same eight colours |
| `58` | hides the text until the reader asks for it |
| `59`, `5A` | parts of a block together, parts of a block apart |
| `5C`, `5D` | black background, background in the present colour |
| `5E`, `5F` | a command shows the last block in its place, a command shows a space |

A command fills one place on the screen and holds until the end of the row. A new row begins with white letters on black. While blocks are switched on, the bytes `20` to `3F` and `60` to `7F` are blocks, and `40` to `5F` stay capital letters.

Black (`40` and `50`) isn't quite standard for Prestel, by the guide of PrestelView, but good terminals know it.

## Open questions and notes

- How a raw frame stores the commands isn't told in the readme of ppmtovtx. Its source code should show it

## Sources

- Date and developer: [Prestel](https://en.wikipedia.org/wiki/Prestel) at Wikipedia. The full service began in 1979
- [ETS 300 072](https://www.etsi.org/deliver/etsi_i_ets/300001_300099/300072/01_60/ets_300072e01p.pdf)
- [CEPT Recommendation T/CD 06-01](https://en.wikipedia.org/wiki/CEPT_Recommendation_T/CD_06-01)
- [PrestelView 3.4](https://aminet.net/package/gfx/show/PstView34), whose frames are dated 25 June 1992
- [VTX5000, part 1](https://damieng.com/blog/2026/prism-vtx5000-part-1/)
- [ppmtovtx 1.3](https://aminet.net/package/gfx/pbm/ppmtovtx)
- [vtx.datatype 1.6](https://aminet.net/package/util/dtype/vtx_dt)
