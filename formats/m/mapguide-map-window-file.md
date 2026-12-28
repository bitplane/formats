---
id: mapguide-map-window-file
name: "MapGuide Map Window File"
also_known_as: ["MWF", "MWX"]
kinds: ["vector"]
extensions: ["mwf", "mwx"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
first_released: "<=1997"
date_basis: "sourced limit: the date of TUTORIAL.MWF, 5 September 1997, on the CD of AutoCAD Map Release 3"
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

- On the [CD of AutoCAD Map Release 3](https://archive.org/details/Autodesk_AutoCAD_Map_Release_3_Autodesk_1999_12903-014808-0010), with MapGuide Author, from September and October 1997: [`NEWMAP.MWF`](https://archive.org/download/Autodesk_AutoCAD_Map_Release_3_Autodesk_1999_12903-014808-0010/Autodesk%20AutoCAD%20Map%20Release%203%20%28Autodesk%29%281999%29%2812903-014808-0010%29.iso/AUTHOR/NEWMAP.MWF) (138,751 bytes), [`TUTORIAL.MWF`](https://archive.org/download/Autodesk_AutoCAD_Map_Release_3_Autodesk_1999_12903-014808-0010/Autodesk%20AutoCAD%20Map%20Release%203%20%28Autodesk%29%281999%29%2812903-014808-0010%29.iso/AUTHOR/MWF/TUTORIAL.MWF) (143,598 bytes)

## Original software

- [CD of AutoCAD Map Release 3](https://archive.org/details/Autodesk_AutoCAD_Map_Release_3_Autodesk_1999_12903-014808-0010), 1999: its folder `AUTHOR` holds the installer of MapGuide Author, of February 1998, for Windows

## Related formats

None known.

## Technical specification

Not found. According to Autodesk's paper the file holds window properties, layer definitions with rules for style, symbols and a pop-up menu. A layer that appears in several maps is stored in each of them.

## Open questions and notes

None recorded yet.

## Sources

- Date: the file `TUTORIAL.MWF`, 5 September 1997, on the [CD of AutoCAD Map Release 3](https://archive.org/details/Autodesk_AutoCAD_Map_Release_3_Autodesk_1999_12903-014808-0010)
- [Autodesk: migrating from MapGuide 6.5](http://images.autodesk.com/apac_sapac_main/files/migrating_from_autodesk_mapguide_60.5_to_the_new_mapguide_technology.pdf)
- [Autodesk MapGuide: What's New in Release 6.5](https://archive.org/details/manualsbase-id-67914)
- [Autodesk MapGuide Viewer help, 2003 (in German)](https://archive.org/details/manualzilla-id-6802908)
