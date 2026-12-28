---
id: atari-jaguar-jagpeg
name: "Atari Jaguar JPEG (JagPEG, BPEG)"
also_known_as: ["JagPEG", "BPEG"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["jag", "bpg"]
mime_types: []
platforms: ["Atari Jaguar"]
developers: ["Atari"]
first_released: "<=1993"
date_basis: "sourced limit: ST Applications, December 1993, on JagPEG"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "specification", "MIME type"]
---

# Atari Jaguar JPEG (JagPEG, BPEG)

Pictures for games of the Atari Jaguar, packed in a way made from JPEG. A game carries them packed and unpacks them on the console.

## How to recognise it

No first bytes recorded. Go by the ending.

## Versions and variants

- `.jag`: JagPEG, the first kind
- `.bpg`: BPEG, which took its place in Atari's development kit

## What opens it

| Program | What it does |
|---|---|
| Games for the Atari Jaguar | unpack the pictures they carry |

## Documentation

- [Atari Jaguar reverse engineering](https://www.retroreversing.com/jaguar): list of the file endings in Atari's development kit
- [ST Applications 36](https://archive.org/details/st-applications-36-december-1993): December 1993; JagPEG was meant for games on cartridge
- [Atari Jaguar Development Manual](https://archive.org/details/jaguar_dev_manual): the scanned manual; not opened, so it is not known what it says on these files

## Samples

None recorded yet.

## Original software

- [Atari Jaguar SDK](https://archive.org/details/jaguar_dev_manual): in the same item as the manual. `Atari Jaguar SDK.7z` has the packer `BIN/CBPEG.EXE` (18 October 1994) and, in the folder `BPEG`, the source of the unpacker `BPEG.S` with a `README.TXT` and two test pictures, `FISH.TGA` and `PATRICK.TGA`

## Related formats

None known.

## Technical specification

Not published, and no open reader was found.

## Open questions and notes

- Other files also end in `.jag`: programs for the Jaguar Server, and older output of the tool 3DS2JAG.
- BPEG is not the BPG format of Fabrice Bellard, which has the same ending.

## Sources

- [Atari Jaguar reverse engineering](https://www.retroreversing.com/jaguar)
- [ST Applications 36](https://archive.org/details/st-applications-36-december-1993)
