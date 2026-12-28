---
id: stripe-objf
name: "Stripe triangle strips (OBJF)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["objf"]
mime_types: []
platforms: ["Unix"]
developers: ["State University of New York at Stony Brook"]
first_released: "<=2000"
date_basis: "sourced limit: a discussion of January 2000 names the lines of the file"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "date"]
---

# Stripe triangle strips (OBJF)

The output of Stripe, a program that joins the triangles of a 3D model into long strips, which a graphics card draws faster. It takes a Wavefront OBJ file and writes nearly the same text again, with strips in place of single faces.

## How to recognise it

A text like Wavefront OBJ, with lines that start with `t` and `q`.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.objf` | saves only | shapes | in the list of 2014, no entry in the history |

## What opens it

| Program | What it does |
|---|---|
| Stripe | the program itself writes it |
| 3D Object Converter (Windows, closed) | only writes it, by its list |

## Documentation

The home page of the program was not read:

- [Stripe](https://www3.cs.stonybrook.edu/~stripe/) (not checked: the site refuses automated readers)
- [triangle strip & stripe](https://groups.google.com/g/comp.graphics.api.opengl/c/Q0Zjflf_KvE), comp.graphics.api.opengl: a question that explains the lines
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)
- [The list of September 2014](http://web.archive.org/web/20140924112648/http://3doc.i3dconverter.com:80/formats-f.html), archived copy
- [Manual of the program](https://github.com/crtc-demos/objconvert/blob/45c44d1f0872dbe5e7fdb001f174f4a97a02ba63/stripe/stripeman.txt), `stripeman.txt`: it turns `.obj` into `.objf`

## Samples

None recorded yet.

## Original software

- [Source code of Stripe](https://github.com/crtc-demos/objconvert/tree/45c44d1f0872dbe5e7fdb001f174f4a97a02ba63/stripe), a copy kept in objconvert
- [Another copy](https://github.com/Dsssyc/ReinterpretedTexture_Builder/tree/e8a3d3909b05cc522046ede4cfebbb1583ffb027/lib/stripe), kept in ReinterpretedTexture_Builder

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): the format it is based on

## Technical specification

The lines of an OBJ file stay as they are. A line that starts with `t` begins a strip of triangles, and a line that starts with `q` goes on with it. The numbers are those of the points.

## Open questions and notes

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [triangle strip & stripe](https://groups.google.com/g/comp.graphics.api.opengl/c/Q0Zjflf_KvE)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
- [The list of September 2014](http://web.archive.org/web/20140924112648/http://3doc.i3dconverter.com:80/formats-f.html)
- [Manual of the program](https://github.com/crtc-demos/objconvert/blob/45c44d1f0872dbe5e7fdb001f174f4a97a02ba63/stripe/stripeman.txt)
