---
id: hp-paintjet
name: "HP Paintjet"
also_known_as: []
kinds: ["raster"]
extensions: ["pjxl"]
mime_types: []
platforms: []
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "HP Paintjet"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# HP Paintjet

The HP Paintjet line of printers uses a type of bitmap graphics, apparently in conjunction with the [PCL](https://fileformats.archiveteam.org/wiki/PCL) printer command language, which documents some features involving transmission of bitmaps.

Apparently such bitmaps have been known to be stored in files with a .pjxl extension, but not much is documented online about them; trying to google it mostly yields the rash of SEO-friendly script-generated sites that put up pages on every conceivable file format written in Mad-Lib style: "Are you trying to open a (PJXL) file? You may want to know what a (PJXL) file is. Well, Joe's Grand File Format Documentation Site is the foremost expert in documenting (PJXL) files. A (PJXL) file is a(n) (HP PAINTJET PCL BITMAP GRAPHIC). How do you open a(n) (HP PAINTJET PCL BITMAP GRAPHIC)? Try these file conversion programs: (NONE LISTED). Or your best approach is to click on the file and hope your operating system is configured by default to open something useful. (Praying a lot might help.)" Perhaps it goes on to advertise a commercial file recovery service that specializes in (PJXL) files... honest!

All things considered, this site is admittedly not being all that much more helpful to you in figuring out what to do with those oddball PJXL files you may be struggling with. But it does link to the [PCL](https://fileformats.archiveteam.org/wiki/PCL) article, which in turn links to some documentation manuals which might possibly help you. If you find some solid information, it would be nice if you'd register an account on this wiki and participate here by writing up what you've found!

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm pjtoppm | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [NetPBM](https://fileformats.archiveteam.org/wiki/Netpbm) ppmtopjxl

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the plugin reads PaintJet files (.pj)
- nothing here reads the PaintJet XL kind (.pjxl), which netpbm only writes

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HP_Paintjet), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `sources/p3/plug/pillow-netpbm` (survey file; public link needed) (format.py)
