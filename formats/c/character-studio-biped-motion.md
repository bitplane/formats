---
id: character-studio-biped-motion
name: "Character Studio Biped motion (BIP)"
also_known_as: ["BIP", "Character Studio thumbnail"]
kinds: ["3D model or scene"]
extensions: ["bip"]
mime_types: []
platforms: ["Windows"]
developers: ["Discreet"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of <=1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["characterStudioThumbnail"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Character Studio Biped motion (BIP)

`.bip` files hold the movements of a figure with two legs. They come from Character Studio, an addition to the 3D program 3D Studio MAX. A small preview picture is stored inside, which is what picture viewers such as XnView show.

## How to recognise it

The file starts with `90 01`, a changing byte, then `00 00 00 58 01`. The extension is `.bip`.

## Versions and variants

None recorded yet.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| XnView | in its format list, as a thumbnail |
| Character Studio | the original program |

## Documentation

None found yet.

## Samples

- [dexvert samples: characterStudioThumbnail](https://sembiance.com/fileFormatSamples/image/characterStudioThumbnail/)
- [Character Studio 1.0](https://archive.org/details/kinetixcharacterstudio1.0): `BALLET.BIP`, `CATWALK.BIP`, `WALK.BIP` and others in `SAMPLES/CSTUDIO`, and more in `TUTORIAL/CSTUDIO` of its ZIP file. There are also figures (`.FIG`) and footsteps (`.STP`).

From Character Studio 1.0:

- [`Kinetix Character Studio 1.0/TUTORIAL/CSTUDIO/FLIP1.BIP`](https://archive.org/download/kinetixcharacterstudio1.0/Kinetix%20Character%20Studio%201.0.zip/Kinetix%20Character%20Studio%201.0%2FTUTORIAL%2FCSTUDIO%2FFLIP1.BIP) (15,918 bytes)
- [`Kinetix Character Studio 1.0/SAMPLES/CSTUDIO/FLIP.BIP`](https://archive.org/download/kinetixcharacterstudio1.0/Kinetix%20Character%20Studio%201.0.zip/Kinetix%20Character%20Studio%201.0%2FSAMPLES%2FCSTUDIO%2FFLIP.BIP) (19,378 bytes)

From release 2:

- [`CSTUDIO/MOTIONS/FOOTSTEP/RUNLOOPC.BIP`](https://archive.org/download/Character_Studio_Discreet_Release_2_13902-014831-0011_2000/Character%20Studio%20%28Discreet%29%28Release%202%29%2813902-014831-0011%29%282000%29.ISO/CSTUDIO%2FMOTIONS%2FFOOTSTEP%2FRUNLOOPC.BIP) (11,984 bytes)
- [`CSTUDIO/TUTORIAL/FLIP1.BIP`](https://archive.org/download/Character_Studio_Discreet_Release_2_13902-014831-0011_2000/Character%20Studio%20%28Discreet%29%28Release%202%29%2813902-014831-0011%29%282000%29.ISO/CSTUDIO%2FTUTORIAL%2FFLIP1.BIP) (20,356 bytes)

## Original software

- [Character Studio Release 2](https://archive.org/details/Character_Studio_Discreet_Release_2_13902-014831-0011_2000) (2000), Windows, archive.org
- [Character Studio 1.0](https://archive.org/details/kinetixcharacterstudio1.0) by Kinetix, for 3D Studio MAX 1, and [another copy](https://archive.org/details/characterestudio), dated 1996

## Related formats

None found yet.

## Technical specification

Not written yet.

## Open questions and notes

- TrID found the text `TRUEVISION-XFILE.` in all 747 files it used. TGA files end with that text, so the preview may be a [TGA](../t/tga.md) picture.

## Sources

- Date: <https://archive.org/details/character-studio-discreet-release-2-patched>
- <https://archive.org/details/Character_Studio_Discreet_Release_2_13902-014831-0011_2000>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Character Studio Biped motion`
- [Wikipedia: 3ds Max](https://en.wikipedia.org/wiki/3ds_Max)
- [Character Studio 1.0](https://archive.org/details/kinetixcharacterstudio1.0)
- [Another copy](https://archive.org/details/characterestudio)
