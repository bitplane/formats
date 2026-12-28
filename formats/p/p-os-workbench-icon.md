---
id: p-os-workbench-icon
name: "p.OS Workbench icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["info"]
mime_types: []
platforms: ["p.OS"]
developers: ["proDAD"]
first_released: "<=1997"
date_basis: "sourced limit: icon files on the pre-release CD, 23 July and 8 August 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pOSWorkbenchIcon"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# p.OS Workbench icon

The icon file of p.OS, an operating system for the Amiga by proDAD. A pre-release CD is dated August 1997 on archive.org. The files carry the same `.info` extension as ordinary Amiga icons but are built differently.

## How to recognise it

An IFF file: `FORM` at offset 0 and `PICNDOBJ` at offset 8. An `AGFX` chunk appears further in. From TrID, whose definition was made from 75 files.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

- TrID's definition was made from 75 files
- The [p.OS pre-release CD](https://archive.org/details/pos-amiga) has 93 `.info` files, for example `pOS/Demos/MESA/MESA_FPU/Sample_font.info`. Small ones: [`Fire.info`](https://archive.org/download/pos-amiga/POS_Install.iso/pOS/Demos/Fire.info) (86 bytes), [`Clock.info`](https://archive.org/download/pos-amiga/POS_Install.iso/pOS/Tools/Clock.info) (124 bytes), [`pShell.info`](https://archive.org/download/pos-amiga/POS_Install.iso/pOS/Tools/pShell.info) (138 bytes), [`Demos.info`](https://archive.org/download/pos-amiga/POS_Install.iso/pOS/Demos.info) (142 bytes). Which of them are of this kind is open

## Original software

- p.OS pre-release (1997); p.OS (Amiga); pre-release
- The p.OS pre-release disc is on archive.org

## Related formats

- [Amiga Workbench icon](../a/amiga-workbench-icon.md): same extension, different layout

## Technical specification

Not written yet.

## Open questions and notes

- an IFF file of type PICN with an AGFX part, the picture kind p.OS used
- ordinary Amiga icon readers do not take it
- A web search and archive.org turned up no description of the icon layout.

## Sources

- Date: [archive.org: p.OS Pre-Release CD](https://archive.org/details/pos-amiga), dated 1997-08-01
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (p.OS-Workbench icon)
