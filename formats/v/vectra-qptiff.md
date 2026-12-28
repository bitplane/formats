---
id: vectra-qptiff
name: "PerkinElmer Vectra QPTIFF"
also_known_as: ["QPTIFF", "Akoya QPTIFF"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["qptiff", "tif"]
mime_types: []
platforms: ["any"]
developers: ["PerkinElmer", "Akoya Biosciences"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# PerkinElmer Vectra QPTIFF

Scans of whole microscope slides from the Vectra scanners. The slide can be shown in normal colours, or as many grey pictures, one for each glowing dye. The file is a TIFF with some rules on top.

## How to recognise it

It is a TIFF file whose `Software` tag starts with `PerkinElmer-QPI`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Bio-Formats](https://bio-formats.readthedocs.io/en/v8.1.0/formats/vectra-qptiff.html) | open source, reads it |

## Documentation

- [Page about it in the Bio-Formats manual](https://bio-formats.readthedocs.io/en/v8.1.0/formats/vectra-qptiff.html)
- [`VectraReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/VectraReader.java)
- [PerkinElmer's description](https://downloads.openmicroscopy.org/images/Vectra-QPTIFF/perkinelmer/PKI_Image%20Format.docx), a Word file (not checked: the site gives automated readers no answer)

## Samples

- [Samples for Bio-Formats](https://downloads.openmicroscopy.org/images/Vectra-QPTIFF/) (not checked: the site gives automated readers no answer)

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the file around it
- [PerkinElmer Nuance IM3](../p/perkinelmer-nuance-im3.md): another format of the same maker
- [Hamamatsu NDPI](../h/hamamatsu-ndpi.md): slides from another maker, in a TIFF too

## Technical specification

From Bio-Formats. The pictures stand in this order:

1. the slide in full size: one picture with colours, or one grey picture for each dye
2. a small preview in colours
3. perhaps smaller copies of the slide, each half as wide and high as the one before
4. perhaps an overview of the whole glass, and a photo of the label

Each picture has a text in XML in its `ImageDescription` tag. `ImageType` in it tells what the picture is. The settings of the scan are there too, as XML or JSON.

Beside the file there may be others: `_annotations.xml` with marks, and TIFF files such as `Label.tif`, `FocusMap.tif` and `SampleMask.tif`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Page about it in the Bio-Formats manual](https://bio-formats.readthedocs.io/en/v8.1.0/formats/vectra-qptiff.html)
- [`VectraReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/VectraReader.java)
