---
id: motion-graphics-template
name: "Motion Graphics template"
also_known_as: ["MOGRT", "AEGRAPHIC"]
kinds: ["animation", "vector", "document, catalogue or container"]
extensions: ["mogrt", "aegraphic", "prgraphic"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "specification", "MIME type"]
---

# Motion Graphics template

Ready title or animation for Adobe Premiere Pro, with a few things left open for the user to change, such as the text or a colour. It is a ZIP file. Templates come from After Effects or from Premiere Pro itself, and the two hold different things.

## How to recognise it

A ZIP file (`PK`) with `definition.json` inside, and beside it one of these:

| Name | Made in |
|---|---|
| `project.aegraphic` | After Effects |
| `project.prgraphic` | Premiere Pro |

## Versions and variants

`.aegraphic` isn't used alone as a rule. It is the inner part of a `.mogrt` file, and a ZIP file too.

## What opens it

| Program | What it does |
|---|---|
| After Effects, Premiere Pro (closed) | the original programs; Premiere Pro takes the `.mogrt`, not the `.aegraphic` |
| [betterAfterEffects](https://github.com/FELIXDAD/betterAfterEffects/blob/461be915226b34a25501bc878727ba28fe9de4e0/crates/bae-interop-ae/src/mogrt.rs) (Rust) | takes the After Effects project out of a template |
| [OpenReel Video](https://github.com/Augani/openreel-video/blob/ed150e8900a6b75713d4fd57418ea132e1a0a888/packages/core/src/graphic-templates/mogrt/import.ts) (TypeScript) | takes in templates made in Premiere Pro |

## Documentation

- [`mogrt.rs`](https://github.com/FELIXDAD/betterAfterEffects/blob/461be915226b34a25501bc878727ba28fe9de4e0/crates/bae-interop-ae/src/mogrt.rs), betterAfterEffects: what lies in a template from After Effects
- [`definition.ts`](https://github.com/Augani/openreel-video/blob/ed150e8900a6b75713d4fd57418ea132e1a0a888/packages/core/src/graphic-templates/mogrt/definition.ts) and [`import.ts`](https://github.com/Augani/openreel-video/blob/ed150e8900a6b75713d4fd57418ea132e1a0a888/packages/core/src/graphic-templates/mogrt/import.ts), OpenReel Video: the description and templates from Premiere Pro
- [Question about `.aegraphic`](https://community.adobe.com/questions-729/can-t-import-aegraphic-file-through-essential-graphics-1395488), Adobe's forum: how to get the project out by hand
- [TrID: MOGRT](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mogrt.trid.xml)

## Samples

None recorded yet.

## Original software

- [Adobe Premiere Pro, trial](https://archive.org/details/adobe-premiere-pro-12-all-trial): version 12, files of October 2017
- [Adobe After Effects, trial](https://archive.org/details/adobe-after-effects-15-all-trial): version 15, files of October 2017

## Related formats

- [Adobe After Effects project](../a/after-effects-project.md): lies inside the `.aegraphic` part

## Technical specification

From betterAfterEffects, OpenReel Video and TrID.

| Name in the ZIP | Contents |
|---|---|
| `definition.json` | description: which program made it (`authorApp` is `ppro` or `aeft`) and what the user can change |
| `thumb.png` | small preview |
| `project.aegraphic` | a ZIP file with the After Effects project (`.aep`) and a folder with its pictures and films |
| `project.prgraphic` | the drawing from Premiere Pro |

To get at an After Effects project, change both endings to `.zip`, one after the other, and unpack them.

OpenReel Video's author had no real file from Premiere Pro for the description and warns that the kinds of controls aren't published.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`mogrt.rs`](https://github.com/FELIXDAD/betterAfterEffects/blob/461be915226b34a25501bc878727ba28fe9de4e0/crates/bae-interop-ae/src/mogrt.rs)
- [`definition.ts`](https://github.com/Augani/openreel-video/blob/ed150e8900a6b75713d4fd57418ea132e1a0a888/packages/core/src/graphic-templates/mogrt/definition.ts)
- [`import.ts`](https://github.com/Augani/openreel-video/blob/ed150e8900a6b75713d4fd57418ea132e1a0a888/packages/core/src/graphic-templates/mogrt/import.ts)
- [Question about `.aegraphic`](https://community.adobe.com/questions-729/can-t-import-aegraphic-file-through-essential-graphics-1395488)
- [TrID: MOGRT](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mogrt.trid.xml)
