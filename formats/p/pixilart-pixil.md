---
id: pixilart-pixil
name: "Pixilart drawing (PIXIL)"
also_known_as: ["Pixilart project"]
kinds: ["raster", "animation"]
extensions: ["pixil"]
mime_types: []
platforms: []
developers: ["Pixilart"]
first_released: "<=2023"
date_basis: "sourced limit: a drawing put on GitHub on 22 February 2023"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "software that opens it"]
---

# Pixilart drawing (PIXIL)

A pixel drawing or a small animation from the drawing page of pixilart.com. It keeps the layers and the frames apart.

## How to recognise it

Text in JSON. One sample begins with `{"application":"pixil","type":".pixil","version":"2.7.0"`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Pixilart (web page, closed) | the original program |
| [png_to_pixil](https://github.com/12joan/png_to_pixil/tree/a4bed43e221f614c150917bf6666724f9655c169) (Ruby, open) | only makes `.pixil` files, from PNG |
| [AsepriteConvert](https://github.com/QWavey/AsepriteConvert/blob/e9e9ffae42fe98bcfad24adc9b54a3d6e22a40cc/README.md) (open) | only makes `.pixil` files, from Aseprite drawings |

## Documentation

- [AsepriteConvert](https://github.com/QWavey/AsepriteConvert/blob/e9e9ffae42fe98bcfad24adc9b54a3d6e22a40cc/README.md): its description tells what it writes into the file
- [png_to_pixil](https://github.com/12joan/png_to_pixil/tree/a4bed43e221f614c150917bf6666724f9655c169)

## Samples

- In repositories of users: [`Vu.pixil`](https://github.com/stgiga/UnifontEX/blob/c926e9a579f5a908149eec1d7b728d1a306d36a9/Vu.pixil) (5,285 bytes), [`fVT.pixil`](https://github.com/stgiga/UnifontEX/blob/c926e9a579f5a908149eec1d7b728d1a306d36a9/fVT.pixil) (5,377 bytes), [`logo.pixil`](https://github.com/misprit7/computerraria/blob/0379d5b0d89dbb7fd4342b3afff9c3be5e1ab9d8/doc/logo.pixil) (15,923 bytes)

## Original software

None recorded yet.

## Related formats

- [Aseprite](../a/aseprite.md): drawings of another program for pixel art

## Technical specification

What AsepriteConvert writes:

- each frame has a list of layers and a speed;
- each layer has an opacity;
- the pictures are PNG files, written in Base64;
- there are fields for the palette, the speed, the author and a contact.

## Open questions and notes

- This comes from programs that write the format. Of the files of Pixilart only the first bytes of one were looked at.

## Sources

- Date: [`logo.pixil`](https://github.com/misprit7/computerraria/blob/0379d5b0d89dbb7fd4342b3afff9c3be5e1ab9d8/doc/logo.pixil), first put on GitHub on 22 February 2023
- [AsepriteConvert](https://github.com/QWavey/AsepriteConvert/blob/e9e9ffae42fe98bcfad24adc9b54a3d6e22a40cc/README.md)
- [png_to_pixil](https://github.com/12joan/png_to_pixil/tree/a4bed43e221f614c150917bf6666724f9655c169)
