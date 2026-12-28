---
id: performer-im
name: "IRIS Performer test scene (IM)"
also_known_as: ["IM"]
kinds: ["3D model or scene"]
extensions: ["im"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["Silicon Graphics"]
first_released: "<=1995"
date_basis: "sourced limit: the IRIS Performer guide of 1995 describes the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# IRIS Performer test scene (IM)

Small 3D scenes as text. The makers of IRIS Performer wrote them to try new functions, such as letters in 3D, and added to the format whenever the program could do something new.

## How to recognise it

By the ending `.im`. It is a text file without a signature. Many other formats use the same ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: what the format is for, and an example

## Samples

The guide names the examples `fontsample.im` and `fontsample2.im` among the data of IRIS Performer. They were not looked at.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

- [IRIS Performer terrain control file (PTU)](../p/performer-ptu.md): another format made for IRIS Performer

## Technical specification

The guide shows one example and gives no list of the words. It makes 3D letters:

```
breakup 0 0.0 0 0
new root top
end_root
new font mistr-extruded Mistr 3
end_font
new str_text textnode mistr-extruded 1
Hello World||
end_text
attach top textnode
```

`new` begins an object with a type and a name, a word such as `end_font` closes it, and `attach` hangs one object below another.

## Open questions and notes

- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
