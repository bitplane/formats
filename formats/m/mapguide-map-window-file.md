---
id: mapguide-map-window-file
name: "MapGuide Map Window File"
also_known_as: ["MWF", "MWX"]
kinds: ["vector"]
extensions: ["mwf", "mwx"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
first_released: "<=2003"
date_basis: "sourced limit: the help file of the viewer"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# MapGuide Map Window File

Maps for web pages made with Autodesk MapGuide Author. The file holds the map's layers with their styles and symbols. A browser add-on showed it. MapGuide Enterprise, the successor of version 6.5, no longer used it.

## How to recognise it

The `.mwx` form is XML. The first bytes of `.mwf` weren't found.

## Versions and variants

- `.mwf`: the form for the browser.
- `.mwx`: the same as XML, for editing by programs.

Release 6.5 (2004) changed the `.mwf` form. MapGuide Author converts older files when it opens them.

## What opens it

| Program | What it does |
|---|---|
| Autodesk MapGuide Author | makes maps |
| MapGuide Dynamic Authoring Toolkit | turns `.mwf` into XML and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Autodesk: migrating from MapGuide 6.5](http://images.autodesk.com/apac_sapac_main/files/migrating_from_autodesk_mapguide_60.5_to_the_new_mapguide_technology.pdf)
- [What's New in Release 6.5](https://archive.org/details/manualsbase-id-67914), Autodesk, April 2004: the new form of the file
- [Help of MapGuide Viewer](https://archive.org/details/manualzilla-id-6802908) (2003, in German): how a map is called from a web page

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Not found. According to Autodesk's paper the file holds window properties, layer definitions with rules for style, symbols and a pop-up menu. A layer that appears in several maps is stored in each of them.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Autodesk MapGuide Viewer help, 2003](https://archive.org/details/manualzilla-id-6802908)
- [Autodesk: migrating from MapGuide 6.5](http://images.autodesk.com/apac_sapac_main/files/migrating_from_autodesk_mapguide_60.5_to_the_new_mapguide_technology.pdf)
- [Autodesk MapGuide: What's New in Release 6.5](https://archive.org/details/manualsbase-id-67914)
- [Autodesk MapGuide Viewer help, 2003 (in German)](https://archive.org/details/manualzilla-id-6802908)
