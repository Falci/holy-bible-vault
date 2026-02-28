---
type: chapter
book: Exodus 
book_id: 2 
chapter: 11
verses: 10
---
# Exodus 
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
## Chapter 11
Yahweh said to [[people/Moses|Moses]], "Yet one plague more will I bring on [[people/Pharaoh_4|Pharaoh]], and on Egypt; afterwards he will let you go. When he lets you go, he will surely thrust you out altogether. ^1

Speak now in the ears of the people, and let them ask every man of his neighbor, and every woman of her neighbor, jewels of silver, and jewels of gold." ^2

Yahweh gave the people favor in the sight of the Egyptians. Moreover the man [[people/Moses|Moses]] was very great in the land of Egypt, in the sight of [[people/Pharaoh_4|Pharaoh]]'s servants, and in the sight of the people. ^3

[[people/Moses|Moses]] said, "This is what Yahweh says:  'About midnight I will go out into the midst of Egypt, ^4

and all the firstborn in the land of Egypt shall die, from the firstborn of [[people/Pharaoh_4|Pharaoh]] who sits on his throne, even to the firstborn of the female servant who is behind the mill; and all the firstborn of livestock. ^5

There shall be a great cry throughout all the land of Egypt, such as there has not been, nor shall be any more. ^6

But against any of the children of [[people/Jacob|Israel]] a dog won't even bark or move its tongue, against man or animal; that you may know that Yahweh makes a distinction between the Egyptians and Israel. ^7

All these your servants shall come down to me, and bow down themselves to me, saying, "Get out, with all the people who follow you;" and after that I will go out.'" He went out from [[people/Pharaoh_4|Pharaoh]] in hot anger. ^8

Yahweh said to [[people/Moses|Moses]], "[[people/Pharaoh_4|Pharaoh]] won't listen to you, that my wonders may be multiplied in the land of Egypt." ^9

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] did all these wonders before [[people/Pharaoh_4|Pharaoh]], and Yahweh hardened Pharaoh's heart, and he didn't let the children of [[people/Jacob|Israel]] go out of his land. ^10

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