---
id: photoshop-vanishing-point-vpe
name: "Vanishing Point Exchange (VPE)"
also_known_as: ["Photoshop Vanishing Point Export"]
kinds: ["3D model or scene"]
extensions: ["vpe"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: "<=2009"
date_basis: "sourced limit: books on After Effects from 2009 name the file"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# Vanishing Point Exchange (VPE)

A file that carries a picture from Photoshop into After Effects as a scene with depth. In Photoshop's Vanishing Point filter the user lays planes over the walls and floors of a photo. The export writes the `.vpe` file together with picture files into one folder. After Effects builds layers in space from them.

## How to recognise it

The extension is `.vpe`. The first bytes are not known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Adobe Photoshop (closed) | writes the file: the menu of the Vanishing Point window has "Export for After Effects (vpe)" |
| Adobe After Effects (closed) | reads it with File > Import > Vanishing Point (.vpe) |

## Documentation

- [Photoshop for Video](https://archive.org/details/photoshopforvide0004harr) (2011), Richard Harrington: how to export the file. Only the passages that the archive's text search shows were read.
- [After Effects for Flash, Flash for After Effects](https://archive.org/details/aftereffectsforf00harr) (2009), Richard Harrington: the same way of work, read in the same way
- [After Effects Apprentice](https://archive.org/details/aftereffectsappr0000meye) (2009), Trish Meyer: the import, read in the same way
- [EffectCraft: `vpe.rs`](https://github.com/storytold/effectcraft/blob/a3ea645fc650848abc0516ea5f6b6d60e9c4f16e/crates/engine/src/cmd/vpe.rs): says that the format has no public specification

## Samples

None recorded yet.

## Original software

- [Adobe Photoshop CS5 Extended](https://archive.org/details/adobe-photoshop-cs5-mac-dvd) (2010, Mac), image and scans of the DVD
- [Adobe Photoshop CS3 Extended](https://archive.org/details/adobe_photoshop_cs3_extended)
- [Adobe Photoshop CS6 Extended, trial, Japanese](https://archive.org/details/photoshop-13-ls-16)

None of them was opened for this page.

## Related formats

- [PSD](../p/psd.md): Photoshop's own documents

## Technical specification

There is no public specification. The open program EffectCraft leaves the import out for that reason.

## Open questions and notes

None recorded yet.

## Sources

- [Photoshop for Video](https://archive.org/details/photoshopforvide0004harr)
- [After Effects for Flash, Flash for After Effects](https://archive.org/details/aftereffectsforf00harr)
- [After Effects Apprentice](https://archive.org/details/aftereffectsappr0000meye)
- [EffectCraft: `vpe.rs`](https://github.com/storytold/effectcraft/blob/a3ea645fc650848abc0516ea5f6b6d60e9c4f16e/crates/engine/src/cmd/vpe.rs)
