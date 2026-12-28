---
id: iumsc-crt-xtel
name: "Xtelplot and XMView molecule (XTEL, CRT)"
also_known_as: ["XTEL", "CRT", "Xtelplot"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["xtel", "crt"]
mime_types: ["chemical/x-xtel"]
platforms: ["Windows", "Unix", "Linux"]
developers: ["Indiana University Molecular Structure Center"]
first_released: "<=2000"
date_basis: "sourced limit: [Converting .crt files to .pdb files](http://web.archive.org/web/20011214063905/http://www.iumsc.indiana.edu:80/graphics/crt2pdb.htm), December 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "original software", "second reader"]
---

# Xtelplot and XMView molecule (XTEL, CRT)

Molecules measured from crystals at Indiana University: the place of every atom, and which atoms are joined. Its data server offered them for its own viewers.

## How to recognise it

Plain text. The first line is `CARTESIAN`, then the number of atoms, the number of bonds and a name such as `MSC00000`. The words `ENDATOMS` and `ENDBONDS` close the two lists.

## Versions and variants

- `.xtel`: seen on the university's server for Xtelplot. The samples have atoms and bonds.
- `.crt`: the same text, for XMView. It can also have the cell and the symmetry of the crystal.

## What opens it

| Program | What it does |
|---|---|
| XMView (Indiana University) | shows `.crt` files on Linux and SGI computers |
| Xtelplot (Indiana University) | the program that `.xtel` is named after |
| CRT2PDB (Indiana University, free) | turns `.crt` into `.pdb` in a DOS window |
| SHORTEP (Indiana University) | writes `.crt` |

## Documentation

- [XMView](http://web.archive.org/web/20041020130201/http://www.iumsc.indiana.edu:80/graphics/aboutxmv.html): with a whole `.crt` file as an example
- [Converting .crt files to .pdb files](http://web.archive.org/web/20011214063905/http://www.iumsc.indiana.edu:80/graphics/crt2pdb.htm)
- [XTEL Program Library](http://web.archive.org/web/20060131005348/http://www.iumsc.indiana.edu:80/serverInfo/xtelLib.html), written in 1995: the centre's own programs. It doesn't name Xtelplot or the format.

## Samples

- [Buckyball, 60 atoms](http://web.archive.org/web/20010418193226/http://www.recipnet.indiana.edu:80/common/Weird_and_neat/buckyball/c60.xtel)
- [Sulphur, 8 atoms](http://web.archive.org/web/20010711164157/http://www.recipnet.indiana.edu:80/common/Elements/s8/s8.xtel)
- [A measured crystal, 7401](http://web.archive.org/web/20020319112309/http://www.recipnet.indiana.edu:80/data/7401/7401.xtel)
- [Testosterone](http://web.archive.org/web/20020608030752/http://www.recipnet.indiana.edu:80/common/Bio_human/testost/testosterone.xtel)

## Original software

[CRT2PDB](http://web.archive.org/web/20011214063905/http://www.iumsc.indiana.edu:80/graphics/crt2pdb.htm) is offered on this saved page. The program was not tried. No copy of Xtelplot or XMView was found.

## Related formats

- [Protein Data Bank format (PDB)](../p/protein-data-bank-pdb.md): the format that CRT2PDB writes

## Technical specification

| Part | What each line has |
|---|---|
| first line | `CARTESIAN`, number of atoms, number of bonds, name |
| atoms | a label such as `C(1)`, then x, y, z and the atomic number |
| `ENDATOMS` | end of the atoms |
| bonds | the numbers of the two joined atoms; the first atom is 1 |
| `ENDBONDS` | end of the bonds |
| `CELL` (`.crt` only) | twelve numbers that place the crystal cell |
| `SYMMETRY` to `ENDSYMM` (`.crt` only) | numbered rules, each with nine numbers for the turn and three for the shift |

The first six parts are from the samples and the example. The meaning of the numbers under `CELL` and `SYMMETRY` is read from the one example.

## Open questions and notes

- Xtelplot's own page on the server was not saved.

## Sources

- [XMView](http://web.archive.org/web/20041020130201/http://www.iumsc.indiana.edu:80/graphics/aboutxmv.html)
- [Converting .crt files to .pdb files](http://web.archive.org/web/20011214063905/http://www.iumsc.indiana.edu:80/graphics/crt2pdb.htm)
- [XTEL Program Library](http://web.archive.org/web/20060131005348/http://www.iumsc.indiana.edu:80/serverInfo/xtelLib.html)
