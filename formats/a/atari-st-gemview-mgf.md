---
id: atari-st-gemview-mgf
name: "Atari ST GEMView MGF"
also_known_as: ["MGF"]
kinds: ["raster"]
extensions: ["mgf"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "<=1994"
date_basis: "sourced limit: a program's readme"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gemViewMGF"]
opened_by: "original software"
status: researched
needs: ["versions", "documentation", "specification", "reverse engineering"]
---

# Atari ST GEMView MGF

A packed picture that GEM-View, a picture viewer and converter for the Atari ST by Dieter Fiebelkorn, can read and write. Who made up the format is not known. Its readme calls it "MGF gepackt" (packed) and says that the program saves it with one colour only.

## How to recognise it

Not found. The extension is `.mgf`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| GEM-View 3.03 and later (Atari ST, closed) | reads it, and writes it with one colour |
| dexvert | identifies only |

## Documentation

- The readme of GEM-View 3.06, `gvw_read.txt`, in the folder `Graphics/Gemview` of the [Atari archive of the University of Michigan](https://archive.org/details/umich-atari-archive) at the Internet Archive, names the format

## Samples

- [dexvert samples: gemViewMGF](https://sembiance.com/fileFormatSamples/image/gemViewMGF/)
- 2 on DiscMaster

## Original software

- [Atari archive of the University of Michigan](https://archive.org/details/umich-atari-archive) at the Internet Archive has GEM-View 3.06 (1994) and 3.15 (1995) in the folder `Graphics/Gemview`
- [TCE Falcon 030 Power CD 1](https://archive.org/details/atarist-tce-f030-powercd-1) (1997) at the Internet Archive has GEM-View 3.17

GEM-View is shareware.

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The readme lists the format among new modules by Dirk Meyer in version 3.03. The readme of an earlier test version, of September 1993, doesn't name it.
- Searched TrID's definitions, RECOIL, PNGCrushCS and the Atari Forum Wiki by name and extension.

## Sources

- Date: the readme of GEM-View 3.06 in the [Atari archive of the University of Michigan](https://archive.org/details/umich-atari-archive) at the Internet Archive. The file is of 22 August 1994, and the format came with version 3.03
- [dexvert: `src/format/image/gemViewMGF.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gemViewMGF.js)
