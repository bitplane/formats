---
id: mms-composer-mcf
name: "MMS Composer MCF"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["mcf"]
mime_types: []
platforms: []
developers: []
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mmsComposerFile"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "original software", "reverse engineering", "documentation"]
---

# MMS Composer MCF

Picture messages for mobile phones, made with MMS Composer. TrID's list links it to ArcSoft. The file seems to be a bundle of pictures, sound and text.

## How to recognise it

Begins with a byte that varies and then `00`. At offset 3 is `00 14` and `MA-MMSComposer (MCF)`. The extension is `.mcf`.

Names other tools give it: `MMS Composer File`.

## Versions and variants

None recorded yet.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| foremost | finds a picture inside by searching for its signature. dexvert uses it this way; its one sample holds a PNG |

## Documentation

None found.

## Samples

- [dexvert samples: mmsComposerFile](https://sembiance.com/fileFormatSamples/image/mmsComposerFile/)

## Original software

No copy was found on archive.org by name.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- TrID's list says that files contain the words `TEMP.SMIL`, `.AMR` and `.TXT`. SMIL describes a slide show and AMR is speech, so the bundle probably has a slide show with sound.

## Sources

- Date: no source
- [dexvert: `src/format/image/mmsComposerFile.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mmsComposerFile.js)
