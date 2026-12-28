---
id: tls-ii-demo-object
name: "The Lost Souls \"II\" demo object (BIN)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["bin"]
mime_types: []
platforms: ["DOS"]
developers: ["The Lost Souls"]
first_released: "<=1998"
date_basis: "sourced limit: the makers last changed their description on 13 January 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# The Lost Souls "II" demo object (BIN)

The 3D objects of "II", a demo by the Norwegian group The Lost Souls that came fifth at The Gathering 1998. A converter made them out of LightWave objects.

## How to recognise it

The file starts with a readable text of up to 65 bytes and an end-of-file mark, 66 bytes in all. The text of version 2.00 starts with `CLWO v2.00`. The word `MAIN` stands at offset 66.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.bin` | loads | shapes | 1.10, June 2001 |

## What opens it

| Program | What it does |
|---|---|
| [CLWO](https://github.com/the-lost-souls/II/tree/54efe8653da53dfe91eb05eeedae3905ea65f60f/src/CLWO) (MS-DOS, source open to read, no licence given) | writes it from LightWave objects |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

The makers published their description with the source of the demo:

- [OBJECT.TXT](https://github.com/the-lost-souls/II/blob/54efe8653da53dfe91eb05eeedae3905ea65f60f/src/CLWO/OBJECT.TXT), "Description for vector file-format"
- [DIV.H](https://github.com/the-lost-souls/II/blob/54efe8653da53dfe91eb05eeedae3905ea65f60f/src/CLWO/DIV.H): the same as C structures
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- The repository has LightWave objects such as [D1_10.LWO](https://github.com/the-lost-souls/II/blob/54efe8653da53dfe91eb05eeedae3905ea65f60f/src/CLWO/D1_10.LWO), from which files can be made, but no finished `.bin`.

## Original software

- [Source code and material of "II"](https://github.com/the-lost-souls/II/tree/54efe8653da53dfe91eb05eeedae3905ea65f60f)

Nothing was built or run for this page.

## Related formats

- [LightWave object](../l/lightwave-object.md): what the converter reads

## Technical specification

After the text come chunks. Each has a name of four letters and a 32-bit length that does not count these eight bytes. All numbers are stored low byte first.

| Chunk | Contents |
|---|---|
| `MAIN` | 28 bytes: version of the converter (200 is 2.00), type of object, size of the file, sum of all its bytes, number of corners, of faces and of materials |
| `VERT` | 12 bytes for a corner: x, y, z as floats |
| `POLS` | 40 bytes for a triangle: three numbers of corners, three pairs of texture coordinates as floats, number of the material |
| `MATR` | the materials, each in a chunk `MSPC` |

A material has red, green, blue, own light, diffuse light and transparency; then two numbers for the place and size of the texture; then the name of the texture file, ended by a zero byte.

## Open questions and notes

The description calls the colours whole numbers, the C structure has them as floats.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [OBJECT.TXT](https://github.com/the-lost-souls/II/blob/54efe8653da53dfe91eb05eeedae3905ea65f60f/src/CLWO/OBJECT.TXT)
- [DIV.H](https://github.com/the-lost-souls/II/blob/54efe8653da53dfe91eb05eeedae3905ea65f60f/src/CLWO/DIV.H)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
