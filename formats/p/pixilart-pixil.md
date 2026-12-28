---
id: pixilart-pixil
name: "Pixilart drawing (PIXIL)"
also_known_as: ["Pixilart project"]
kinds: ["raster", "animation"]
extensions: ["pixil"]
mime_types: []
platforms: []
developers: ["Pixilart"]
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
needs: ["date", "samples", "specification", "software that opens it"]
---

# Pixilart drawing (PIXIL)

A pixel drawing or a small animation from the drawing page of pixilart.com. It keeps the layers and the frames apart.

## How to recognise it

Text in JSON. No fixed first bytes are known.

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

None recorded yet.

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

- This comes from programs that write the format. No file of Pixilart itself was looked at.

## Sources

- Date: no source
- [AsepriteConvert](https://github.com/QWavey/AsepriteConvert/blob/e9e9ffae42fe98bcfad24adc9b54a3d6e22a40cc/README.md)
- [png_to_pixil](https://github.com/12joan/png_to_pixil/tree/a4bed43e221f614c150917bf6666724f9655c169)
