---
id: xypad-drawing
name: "XYPad drawing (XYD)"
also_known_as: []
kinds: ["vector"]
extensions: ["xyd"]
mime_types: []
platforms: ["Windows"]
developers: ["Coopware"]
first_released: "<=2011"
date_basis: "sourced limit: the web archive kept the program in November 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "second reader"]
---

# XYPad drawing (XYD)

Drawings of XYPad, a small free Windows program for flat and isometric drawings.

## How to recognise it

A text file that starts with `grid:`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [XYPad](http://www.coopware.in2.info/_xypad.htm) (Windows, closed, free) | the program itself; writes BMP, JPEG, GIF, PNG, TIFF and HTML image maps |

## Documentation

- [XYPad](http://www.coopware.in2.info/_xypad.htm): what the program does

## Samples

- [sample_1.xyd](http://www.coopware.in2.info/xyp/src/sample_1.xyd)
- [sample_3.xyd](http://www.coopware.in2.info/xyp/src/sample_3.xyd)

## Original software

- [XYPad 1.1.1.6](http://www.coopware.in2.info/xyp/xypad.msi) for 64-bit Windows, on the maker's site
- [xypad.zip](https://web.archive.org/web/20111111044203/http://www.coopware.in2.info/xyp/en/xypad.zip), an older version kept by the web archive in 2011

## Related formats

None known.

## Technical specification

Not described by the maker. The two samples show one object per line. Each line starts with the kind of object and a number, and most go on with `xy:` and a place. The fields after the `|` hold colours such as `#dedede`:

```
rect:00,xy:0290,0010,0390,0100|01,01,#000000,#dedede
line:00,xy:0080,0465,0095,0465|01,#000000
```

A `text` line ends with `fn:` and a font name, then `tx:` and the words. A shape can carry a web link after `lk:`.

## Open questions and notes

None recorded yet.

## Sources

- [XYPad](http://www.coopware.in2.info/_xypad.htm)
