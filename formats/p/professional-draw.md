---
id: professional-draw
name: "Professional Draw"
also_known_as: []
kinds: ["vector"]
extensions: ["pdraw", "clips"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Professional Draw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["professionalDraw"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Professional Draw

Professional Draw was a drawing program for the Amiga. There is no known converter program.

**Someone is already working on this format.**

## How to recognise it

.clips files begin with ASCII `PDPF`.

.pdraw files contain ASCII `Professional Draw` at offset 4

Names other tools give it: `Professional Draw clip`, `Professional Draw document`, `Professional Draw page`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Soft-Logik Convert (Amiga) | original program: closed; turns .clips into IFF DR2D, except gradient fills and dashed lines |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: none found; header "PDPF", big-endian file size, "COLR" (read from sample bytes)

### More links

- [Professional Draw 2.0](http://www.classicamiga.com/content/view/5037/62/)
- Professional Draw 3.0 [Disk 1](https://www.planetemu.net/rom/commodore-amiga-applications/professional-draw-v3-0-19xx-gold-disk-inc-disk-1-of-2) [Disk 1](https://www.planetemu.net/rom/commodore-amiga-applications/professional-draw-v3-0-19xx-gold-disk-inc-disk-2-of-2)

## Samples

- [dexvert samples: professionalDraw](https://sembiance.com/fileFormatSamples/image/professionalDraw/)

## Original software

- Professional Draw 3.03 (1992); Amiga; full program
- Where: version 3.03 (1992) disks at Planet Emulation
- Exports: Convert writes IFF DR2D; DSImportClip loads clips into DrawStudio
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the wiki's "no known converter program" is wrong: see Convert
- Other work: PNGCrushCS open issue #933 (Legacy DOS/Windows/Amiga vector editors (KwikDraw, WinDraw, PWDraw, Professional Draw, Pro)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Professional_Draw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Professional_Draw), CC0
- <https://discmaster.textfiles.com/view/1049/Amiga%20Format%20CD38%20%281999-03-15%29%28Future%20Publishing%29%28GB%29%28Track%201%20of%203%29%5B!%5D%5Bissue%201999-04%5D.iso/-websites-/haage%26partner/ftp/softlogik/convert.lha/ReadMe.Now>
- [dexvert: `src/format/image/professionalDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/professionalDraw.js)
- <https://www.planetemu.net/>
- <https://aminet.net/package/util/rexx/DSImportClip>
