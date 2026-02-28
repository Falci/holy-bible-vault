---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 21
verses: 24
---
# Leviticus 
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
## Chapter 21
Yahweh said to [[people/Moses|Moses]], "Speak to the priests, the sons of [[people/Aaron|Aaron]], and say to them, 'A priest shall not defile himself for the dead among his people; ^1

except for his relatives that are near to him:  for his mother, for his father, for his son, for his daughter, for his brother, ^2

and for his virgin sister who is near to him, who has had no husband; for her he may defile himself. ^3

He shall not defile himself, being a chief man among his people, to profane himself. ^4

"'They shall not shave their heads, neither shall they shave off the corners of their beards, nor make any cuttings in their flesh. ^5

They shall be holy to their [[people/YHVH|God]], and not profane the name of their God; for they offer the offerings of Yahweh made by fire, the bread of their God; therefore they shall be holy. ^6

"'They shall not marry a woman who is a prostitute, or profane; neither shall they marry a woman divorced from her husband: for he is holy to his [[people/YHVH|God]]. ^7

You shall sanctify him therefore; for he offers the bread of your [[people/YHVH|God]]:  he shall be holy to you:  for I Yahweh, who sanctify you, am holy. ^8

"'The daughter of any priest, if she profanes herself by playing the prostitute, she profanes her father: she shall be burned with fire. ^9

"'He who is the high priest among his brothers, upon whose head the anointing oil is poured, and that is consecrated to put on the garments, shall not let the hair of his head hang loose, nor tear his clothes; ^10

neither shall he go in to any dead body, nor defile himself for his father, or for his mother; ^11

neither shall he go out of the sanctuary, nor profane the sanctuary of his [[people/YHVH|God]]; for the crown of the anointing oil of his God is upon him.  I am Yahweh. ^12

"'He shall take a wife in her virginity. ^13

A widow, or one divorced, or a woman who has been defiled, or a prostitute, these he shall not marry:  but a virgin of his own people shall he take as a wife. ^14

He shall not profane his seed among his people: for I am Yahweh who sanctifies him.'" ^15

Yahweh spoke to [[people/Moses|Moses]], saying, ^16

"Say to [[people/Aaron|Aaron]], 'None of your seed throughout their generations who has a blemish, may approach to offer the bread of his [[people/YHVH|God]]. ^17

For whatever man he is that has a blemish, he shall not draw near: a blind man, or a lame, or he who has a flat nose, or any deformity, ^18

or a man who has an injured foot, or an injured hand, ^19

or hunchbacked, or a dwarf, or one who has a defect in his eye, or an itching disease, or scabs, or who has damaged testicles; ^20

no man of the seed of Aaron the priest, who has a blemish, shall come near to offer the offerings of Yahweh made by fire. Since has a blemish, he shall not come near to offer the bread of his [[people/YHVH|God]]. ^21

He shall eat the bread of his [[people/YHVH|God]], both of the most holy, and of the holy. ^22

He shall not come near to the veil, nor come near to the altar, because he has a blemish; that he may not profane my sanctuaries, for I am Yahweh who sanctifies them.'" ^23

So [[people/Moses|Moses]] spoke to [[people/Aaron|Aaron]], and to his sons, and to all the children of [[people/Jacob|Israel]]. ^24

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