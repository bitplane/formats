---
id: y-graph-format
name: "Y Graph Format (YGF)"
also_known_as: ["YGF"]
kinds: ["vector"]
extensions: ["ygf"]
mime_types: []
platforms: ["Java"]
developers: ["yWorks"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "MIME type"]
---

# Y Graph Format (YGF)

Binary format for graphs (points joined by lines) of the Java library yFiles. It keeps the drawing too: the look of points and lines, and groups that fold shut. yWorks now advises [GraphML](https://docs.yworks.com/yfiles/doc/api/y/io/YGFIOHandler.html) in its place.

## How to recognise it

No first bytes recorded. Go by the ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| yFiles for Java 2 | class `YGFIOHandler` reads and writes |

## Documentation

- [YGF, yFiles for Java 2.13 developer's guide](https://docs.yworks.com/yfiles/doc/developers-guide/ygf.html): what the format keeps
- [YGFIOHandler](https://docs.yworks.com/yfiles/doc/api/y/io/YGFIOHandler.html): the class, marked as out of date

## Samples

None recorded yet.

## Original software

- [yEd 3.24](https://archive.org/details/y-ed-3.24-with-jre-22-64-bit): the maker's free graph editor, built on yFiles. Not checked whether this version still opens `.ygf`

## Related formats

None known.

## Technical specification

Not published, and no open reader was found.

## Open questions and notes

- The class writes its data through a Java `ObjectOutputStream`. The order of the fields is not described.

## Sources

- Date: no source
- [YGF, yFiles for Java 2.13 developer's guide](https://docs.yworks.com/yfiles/doc/developers-guide/ygf.html)
- [YGFIOHandler](https://docs.yworks.com/yfiles/doc/api/y/io/YGFIOHandler.html)
