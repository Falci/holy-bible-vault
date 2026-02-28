---
type: chapter
book: Genesis 
book_id: 1 
chapter: 1
verses: 31
---
# Genesis 
---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```
---
## Chapter 1
In the beginning [[people/YHVH|God]]{After "God," the Hebrew has the two letters "Aleph Tav" (the first and last letters of the Hebrew alphabet) as a grammatical marker.} created the heavens and the earth. ^1

Now the earth was formless and empty.  Darkness was on the surface of the deep.  [[people/YHVH|God]]'s Spirit was hovering over the surface of the waters. ^2

[[people/YHVH|God]] said, "Let there be light," and there was light. ^3

[[people/YHVH|God]] saw the light, and saw that it was good.  God divided the light from the darkness. ^4

[[people/YHVH|God]] called the light Day, and the darkness he called Night. There was evening and there was morning, one day. ^5

[[people/YHVH|God]] said, "Let there be an expanse in the middle of the waters, and let it divide the waters from the waters." ^6

[[people/YHVH|God]] made the expanse, and divided the waters which were under the expanse from the waters which were above the expanse; and it was so. ^7

[[people/YHVH|God]] called the expanse sky.  There was evening and there was morning, a second day. ^8

[[people/YHVH|God]] said, "Let the waters under the sky be gathered together to one place, and let the dry land appear;" and it was so. ^9

[[people/YHVH|God]] called the dry land Earth, and the gathering together of the waters he called Seas.  God saw that it was good. ^10

[[people/YHVH|God]] said, "Let the earth put forth grass, herbs yielding seed, and fruit trees bearing fruit after their kind, with its seed in it, on the earth;" and it was so. ^11

The earth brought forth grass, herbs yielding seed after their kind, and trees bearing fruit, with its seed in it, after their kind; and [[people/YHVH|God]] saw that it was good. ^12

There was evening and there was morning, a third day. ^13

[[people/YHVH|God]] said, "Let there be lights in the expanse of sky to divide the day from the night; and let them be for signs, and for seasons, and for days and years; ^14

and let them be for lights in the expanse of sky to give light on the earth;" and it was so. ^15

[[people/YHVH|God]] made the two great lights:  the greater light to rule the day, and the lesser light to rule the night. He also made the stars. ^16

[[people/YHVH|God]] set them in the expanse of sky to give light to the earth, ^17

and to rule over the day and over the night, and to divide the light from the darkness.  [[people/YHVH|God]] saw that it was good. ^18

There was evening and there was morning, a fourth day. ^19

[[people/YHVH|God]] said, "Let the waters swarm with swarms of living creatures, and let birds fly above the earth in the open expanse of sky." ^20

[[people/YHVH|God]] created the large sea creatures, and every living creature that moves, with which the waters swarmed, after their kind, and every winged bird after its kind. God saw that it was good. ^21

[[people/YHVH|God]] blessed them, saying, "Be fruitful, and multiply, and fill the waters in the seas, and let birds multiply on the earth." ^22

There was evening and there was morning, a fifth day. ^23

[[people/YHVH|God]] said, "Let the earth bring forth living creatures after their kind, livestock, creeping things, and animals of the earth after their kind;" and it was so. ^24

[[people/YHVH|God]] made the animals of the earth after their kind, and the livestock after their kind, and everything that creeps on the ground after its kind.  God saw that it was good. ^25

[[people/YHVH|God]] said, "Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the birds of the sky, and over the livestock, and over all the earth, and over every creeping thing that creeps on the earth." ^26

[[people/YHVH|God]] created man in his own image.  In God's image he created him; male and female he created them. ^27

[[people/YHVH|God]] blessed them.  God said to them, "Be fruitful, multiply, fill the earth, and subdue it.  Have dominion over the fish of the sea, over the birds of the sky, and over every living thing that moves on the earth." ^28

[[people/YHVH|God]] said, "Behold, I have given you every herb yielding seed, which is on the surface of all the earth, and every tree, which bears fruit yielding seed.  It will be your food. ^29

To every animal of the earth, and to every bird of the sky, and to everything that creeps on the earth, in which there is life, I have given every green herb for food;" and it was so. ^30

[[people/YHVH|God]] saw everything that he had made, and, behold, it was very good. There was evening and there was morning, a sixth day. ^31

---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```