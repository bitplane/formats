---
id: visualworks-boss-stream
name: "VisualWorks BOSS stream"
also_known_as: ["BOSS", "Binary Object Streaming Service", "Binary Object Storage System", "BinaryObjectStorage"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["ParcPlace Systems"]
first_released: "<=2000"
date_basis: "sourced limit: the files that were studied were written in 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions", "samples"]
---

# VisualWorks BOSS stream

A way to save any objects of a program written in VisualWorks, a Smalltalk system from ParcPlace, to a file. BOSS keeps the links between the objects, also when they go round in a ring, and the names of their classes and variables. So the file says what is in it, but not what it means. The ending is up to the program that uses it.

## How to recognise it

The file begins with `BOSS`, a space, a number and a space. All files seen have `BOSS 7 `, and then the bytes `01 00 0E 00 00 00`.

## Versions and variants

Only 7 was seen, in files that a program for Windows wrote in 2000. What the number counts isn't known.

## What opens it

| Program | What it does |
|---|---|
| VisualWorks (closed) | its class `BinaryObjectStorage` writes and reads such files. It needs the classes of the program that wrote them |

No open reader was found.

## Documentation

- [Course notes from San Diego State University](https://eli.sdsu.edu/courses/spring03/cs535/notes/saving/saving.html) show how a program uses it, and point to chapter 21 of the VisualWorks Developer's Guide. They don't describe the bytes

## Samples

Ten assemblies come with [freeCAD of 2000](../f/freecad-koh-assembly.md). The layout was worked out from those and from 45 more with known contents.

## Original software

- [VisualWorks 2.5](https://archive.org/details/visualworks-2.5) (September 1995)
- [VisualWorks Personal 5i](https://archive.org/details/visualworks-personal-v5i-linux) (1998) for Linux
- [VisualWorks 7.7.1, for non-commercial use](https://archive.org/details/visualworks-7.7.1-nc)

None of them was opened for this page.

## Related formats

- [freeCAD (Koh) assembly](../f/freecad-koh-assembly.md) is such a file

## Technical specification

No description was found. A reader written from this one takes all 55 files to the last byte, and every object in them can be reached from the root.

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 7 | `BOSS 7 ` |
| 7 | 2 | 1 |
| 9 | 4 | 14, the number of classes that are known without being described |
| 13 | 4 | the root object, as a reference of 4 bytes |
| 17 | 4 | n, number of objects |
| 21 | 4 | size of all bodies together |
| 25 | 4 × n | table, one entry for each object |
| 25 + 4n | | the bodies, in the same order and without gaps, to the end of the file |

### Table entry

| Size | Meaning |
|---|---|
| 1 | kind, see below |
| 1 | length of the body in bytes. 255 means that the length is in front of the body, as 4 bytes |
| 2 | a number that Smalltalk gave the object. A reader doesn't need it |

| Bits of the kind | Meaning |
|---|---|
| 0 to 3 | 0: the class stands in front of the body, as a reference. 1 to 15: the class is at this place in the list of recent classes |
| 4 | never seen |
| 5 | the body is raw bytes. Otherwise it is a row of references |
| 6 | the class in front doesn't go into the list |
| 7 | references have 2 bytes. Otherwise 4 |

In front of a body come first the class and then the long length, where there is one.

**The list of recent classes** has 15 places. At the start the first 14 hold the known classes, 1 to 14. A class that is written in front of a body goes to the first place, all others move down, and the last one drops out. Using a class from the list doesn't move it. A known class that has dropped out is written as its number.

### Reference

The lowest two bits say what it is, and the rest is the value v.

| Lowest bits | Meaning |
|---|---|
| 2 | object number v, counted from 0 |
| 3 | the whole number v, with a sign. As a class, one of the known classes |
| 0 | v is 0 for nothing, 1 for true and 2 for false. From 3 on it is object number v - 3 |
| 1 | a character. This is a guess, as none was seen |

The third kind of link is used for the root, and for objects whose number is too large for 2 bytes.

### Known classes

Four of the 14 were seen:

| Number | Class | Body |
|---|---|---|
| 1 | Symbol | bytes, a name |
| 4 | a message | three references: receiver, name, list of arguments. It stands for the answer |
| 5 | Double | 8 bytes, f64 |
| 8 | Class | five references: name, false, a text such as `Release 4.1` or nothing, a whole number, list of the names of its variables |

In the whole number of a class the lowest 7 bits are the number of its variables. 0x1000 says that numbered items follow them, as in an array. So an object of a described class is its variables in the order of their names, and then its items.

Two messages were seen. `IdentitySet withAll:` with the members makes a set. `IdentityDictionary withKeysAndValues:` with key, value, key, value makes a dictionary. A reader can build both itself, and should run nothing.

An `OrderedCollection` has the variables `firstIndex` and `lastIndex`, counted from 1. Only the items between them count.

## Open questions and notes

- The other ten known classes, and characters
- Other versions, and files from other kinds of computers

## Sources

- <https://eli.sdsu.edu/courses/spring03/cs535/notes/saving/saving.html>
- <https://discmaster.textfiles.com/browse/10268>
- Experiments with a program that writes such files
