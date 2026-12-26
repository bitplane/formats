---
id: wokna32-font-collection
name: "Wokna32 font collections (WFN, WFV)"
also_known_as: ["WFN", "WFV"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["wfn", "wfv"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# Wokna32 font collections (WFN, WFV)

One font in several sizes in one file, for Wokna32, a set of windows and buttons for DOS programs. The file is an archive like those of the game Duke Nukem 3D, with another ending.

## How to recognise it

The file begins with the 12 letters `KenSilverman`, as every archive of this kind does. One of the files in it is called `MAPA.DAT`.

## Versions and variants

- **WFN**: the fonts inside are [FN fonts](../b/blocek-fn-font.md) with letters of different widths
- **WFV**: the fonts inside are plain VGA fonts, 8 pixels wide

## What opens it

| Program | What it does |
|---|---|
| [Fontána](https://www.laaca.borec.cz/blocek/) (Free Pascal) | font editor; reads them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip): `VNM_WFN.PAS`, `VNM_WFV.PAS`, `GRPUTIL.PAS` and `GRPFILE.PAS`, with remarks in Czech

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FN bitmap font (Bloček)](../b/blocek-fn-font.md): the fonts in a WFN file
- [DOS screen font (F08, F14, F16)](../d/dos-screen-font.md): the fonts in a WFV file
- [V8FONT (V8F)](../v/v8font.md)

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `KenSilverman` |
| 12 | 4 | number of files |
| 16 | | 16 bytes for each file: name (12, filled up with spaces or zeros) and size (4) |

The files follow each other in the same order, without gaps. A file in the archive may be such an archive too.

`MAPA.DAT` is a text. Each font has a line with a star, its name and its size in rows, and the code page may stand in another line:

```
*NAME.EXT = 12
Param1 = 852
```

A program that wants a size which isn't there gets the nearest one. The code page in `MAPA.DAT` goes before the one written in the font.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Fontána 1.2, source](http://www.laaca.borec.cz/soubory/fontana_1.2_src.zip)
