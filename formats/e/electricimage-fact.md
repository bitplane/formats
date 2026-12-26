---
id: electricimage-fact
name: "ElectricImage FACT model"
also_known_as: ["FACT", "ElectricImage 3D file"]
kinds: ["3D model or scene"]
extensions: ["fact", "fac"]
mime_types: []
platforms: ["Macintosh"]
developers: ["Electric Image"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "original software"]
---

# ElectricImage FACT model

FACT is the model format of the ElectricImage Animation System, a renderer and animation program that began on the Macintosh in the late 1980s and was used for films and television. The layout known here was worked out from files by Edward Smith-Rowland, who wrote a converter.

## How to recognise it

The file starts with `FORM`, four bytes with the size of the rest, and `3DFL`.

## Versions and variants

None recorded.

## What opens it

A Perl script by Edward Smith-Rowland turns FACT into Open Inventor or VRML. It is linked from the description. We didn't open it.

## Documentation

- [FACT format, contributed by Edward Smith-Rowland](https://paulbourke.net/dataformats/fact/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

The blocks are those of IFF, as in a [LightWave object](../l/lightwave-object.md).

## Technical specification

Numbers are big-endian. A block is a name of four letters, a 4-byte size that doesn't count these 8 bytes, and the data. Unknown blocks can be skipped. A `FORM` holds a further name and then other blocks:

- `FORM` `3DFL`
  - `FORM` `FHDR` with `FINF`: facts about the whole model
  - `FORM` `GRUP`, one for each group
    - `FORM` `GHDR` with `GINF` and `GATR`: name and properties of the group
    - `CORD`: vertices
    - `ELEM`: facets

**FINF**, 52 bytes:

| Size | Meaning |
|---|---|
| 4 | number of vertices |
| 4 | number of facets |
| 4 | number of groups |
| 24 | six 4-byte floats: smallest x, y, z and largest x, y, z |
| 16 | zero |

**GINF**:

| Size | Meaning |
|---|---|
| 4 | number of vertices of the group |
| 4 | number of facets |
| 4 | number of subgroups |
| 24 | six floats, as above |
| 4 | not known |
| 1 | length of the name |
| … | the name, filled up with zeros |
| 4 | not known |

**CORD** has three 4-byte floats for each vertex: x, y, z.

**ELEM** has the facets one after another. Each starts with 6 bytes, of which the second tells the kind.

| Second byte | What follows |
|---|---|
| 0 | four vertex numbers. If the last one is 0, the facet is a triangle. |
| 1 | a polygon. The sixth byte is the size of the rest in bytes. The first 8 bytes of it are not known, then come the vertex numbers. |

Vertices are counted from 1 in each group. A vertex number has 1 byte if the group has fewer than 256 vertices, 2 bytes if it has fewer than 65,536, and otherwise 4.

Z points into the screen, and corners go clockwise, as far as the author could tell.

## Open questions and notes

- The author left open what `GATR` holds, and whether lines and points can occur in `ELEM`.
- We found no second description.

## Sources

- [Wikipedia: Electric Image Animation System](https://en.wikipedia.org/wiki/Electric_Image_Animation_System), for the history
- [FACT format, contributed by Edward Smith-Rowland](https://paulbourke.net/dataformats/fact/)
