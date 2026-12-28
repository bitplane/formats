---
id: maxwell-mxi
name: "Maxwell image (MXI)"
also_known_as: ["Maxwell Image format", "Maxwell Render Image Format"]
kinds: ["raster"]
extensions: ["mxi"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Next Limit Technologies"]
first_released: "<=2007"
date_basis: "sourced limit: the copyright year in the manual of Maxwell Render 1.6"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1146"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Maxwell image (MXI)

The working file of Maxwell Render, a program that makes pictures from 3D scenes by following the light. It keeps the picture with a high range of brightness, and the state of the calculation too.

## How to recognise it

At offset 2 stands `MXI. Maxwell Image format.`

## Versions and variants

The manual of version 1.6 says that its files are about 3.5 times smaller than before. A file is bigger if it was made with Multilight, because it then keeps the light of each lamp apart.

## What opens it

| Program | What it does |
|---|---|
| Maxwell Render (Windows, macOS, Linux; closed) | the program itself |

## Documentation

- [PRONOM fmt/1146](https://pronom.nationalarchives.gov.uk/fmt/1146), from the Canadian Centre for Architecture
- [Rendering in Maxwell](https://nextlimitsupport.atlassian.net/wiki/spaces/maxwelldocs/pages/5533118/Rendering+in+Maxwell), by the maker: how the program works. It doesn't describe the file
- [Manual of Maxwell Render 1.6](https://archive.org/details/manualzilla-id-5817342) (2007): what the file is for, but not its layout

## Samples

None recorded yet.

## Original software

[Maxwell](https://maxwellrender.com/), at the maker, can be tried for 30 days. It was not opened for this page.

## Related formats

- [V-Ray image (VRIMG)](../v/v-ray-vrimg.md): the same kind of file from another program
- [OpenEXR](../o/openexr.md): the usual open format for such pictures

## Technical specification

No description of the layout was found. The manual of version 1.6 tells what a file holds:

- the light for each pixel, and the colour with transparency (RGBA)
- with Multilight, the light of each lamp for each pixel, so that lamps can be made stronger or weaker afterwards
- the state of the work: Maxwell can go on with a picture from its MXI file

MXI files of one scene from several computers can be merged into one. Each needs its own starting number for the noise. An MXI file can also be used as a lamp's picture or as the surroundings of a scene.

## Open questions and notes

None recorded yet.

## Sources

- [PRONOM fmt/1146](https://pronom.nationalarchives.gov.uk/fmt/1146)
- [Rendering in Maxwell](https://nextlimitsupport.atlassian.net/wiki/spaces/maxwelldocs/pages/5533118/Rendering+in+Maxwell)
- [Manual of Maxwell Render 1.6](https://archive.org/details/manualzilla-id-5817342)
