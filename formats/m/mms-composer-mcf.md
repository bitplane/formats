---
id: mms-composer-mcf
name: "MMS Composer MCF"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["mcf"]
mime_types: []
platforms: ["Windows"]
developers: ["Mobile Action Technology"]
first_released: "<=2003"
date_basis: "sourced limit: dates of the files on the maker's disc"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mmsComposerFile"]
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "reverse engineering", "documentation"]
---

# MMS Composer MCF

Picture messages for mobile phones, made with MMS Composer. This is a part of Handset Manager, a program by Mobile Action Technology that links a phone to a PC. The file seems to be a bundle of pictures, sound and text.

## How to recognise it

Begins with a byte that varies and then `00`. At offset 3 is `00 14` and `MA-MMSComposer (MCF)`. The extension is `.mcf`.

Names other tools give it: `MMS Composer File`.

## Versions and variants

None recorded yet.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Handset Manager, Mobile Action Technology (closed) | the original program; its MMS Composer makes, changes and plays the messages |
| foremost | finds a picture inside by searching for its signature. dexvert uses it this way; its one sample holds a PNG |

## Documentation

No description of the format was found. The [manual of Handset Manager for the Asus V66](https://archive.org/details/manualsbase-id-59020), 2005, shows how the MMS Composer is used. It doesn't name the file.

## Samples

- [dexvert samples: mmsComposerFile](https://sembiance.com/fileFormatSamples/image/mmsComposerFile/): `newyear2.mcf`, which is also on the disc below, with the same size
- The [disc of Handset Manager 7](https://archive.org/details/handset-manager_202303) has 25 ready messages in the folders `MMS` (15 files of July 2003, for example `bday1.mcf` and `romance.mcf`) and `MMS8` (10 files of April 2004, for example `graduation.mcf`). They have 22 to 95 kB. The disc of Handset Manager 9 has the same 25

## Original software

- [Handset Manager 7](https://archive.org/details/handset-manager_202303), with files up to May 2005
- [Handset Manager for infrared](https://archive.org/details/IRDAHandsetManagerDriverCD), a disc of October 2005
- [Handset Manager 9](https://archive.org/details/handset_manager_10_09_2005), October 2005

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- TrID's list says that files contain the words `TEMP.SMIL`, `.AMR` and `.TXT`. SMIL describes a slide show and AMR is speech, so the bundle probably has a slide show with sound.
- TrID's list names ArcSoft as the maker. This is probably an error: the letters `MA` at the start fit Mobile Action, and the files come with its program.

## Sources

- Date: [list of the files on the disc](https://archive.org/download/handset-manager_202303/Handset%20Manager.iso/)
- [dexvert: `src/format/image/mmsComposerFile.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mmsComposerFile.js)
- [List of the files on the disc of Handset Manager 7](https://archive.org/download/handset-manager_202303/Handset%20Manager.iso/)
- [Manual of Handset Manager for the Asus V66](https://archive.org/details/manualsbase-id-59020)
