---
id: kinemac-animation
name: "Kinemac animation (KMC, KMCP)"
also_known_as: []
kinds: ["animation", "3D model or scene"]
extensions: ["kmc", "kmcp"]
mime_types: []
platforms: ["macOS"]
developers: ["Softobe"]
first_released: "<=2022"
date_basis: "sourced limit: [MacUpdate](https://www.macupdate.com/app/mac/18320/kinemac) and [the maker](https://www.softobe.com/kinemac), which date version 2.0.6 to January 2022; KMC is older"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Kinemac animation (KMC, KMCP)

Document of Kinemac, a Mac program for 3D animations in real time.

## How to recognise it

By the endings `.kmc` and `.kmcp`. No first bytes are known. `.kmcp` is a package: a folder that the Finder shows as one file.

## Versions and variants

- KMC: the document alone.
- KMCP: since version 2.0.6. A folder with the KMC file and a folder `Media` with the textures. Older versions of the program cannot read it.

## What opens it

| Program | What it does |
|---|---|
| Kinemac | the original program; turns a KMC file into KMCP when it opens it |

## Documentation

- [Kinemac on MacUpdate](https://www.macupdate.com/app/mac/18320/kinemac): the change to KMCP

## Samples

- The [gallery of the maker](https://www.softobe.com/kinemac/gallery) has a `.kmc` file, packed as ZIP, for most of its animations, such as [MovingText](https://www.softobe.com/kinemac/gallery/contents/MovingText/MovingText.kmc.zip) (126,829 bytes), [Logo](https://www.softobe.com/kinemac/gallery/contents/Logo/Logo.kmc.zip) (479,226 bytes) and [Kinkos](https://www.softobe.com/kinemac/gallery/contents/Kinkos/Kinkos.kmc.zip) (8,353,681 bytes). By the maker the demo version of the program plays them too

## Original software

[Kinemac 2](https://www.softobe.com/kinemac) at the maker, version 2.0.6.

## Related formats

None known.

## Technical specification

The maker has not described the layout of KMC.

## Open questions and notes

- The Polish program Kombi has another file with the ending `.kmc`, which starts with `KOMBI_CLIP_`, says the [TrID list](https://mark0.net/soft-trid-deflist-k.html).

## Sources

- [Kinemac on MacUpdate](https://www.macupdate.com/app/mac/18320/kinemac)
