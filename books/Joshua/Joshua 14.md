---
type: chapter
book: Joshua 
book_id: 6 
chapter: 14
verses: 15
---
# Joshua 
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
## Chapter 14
These are the inheritances which the children of [[people/Jacob|Israel]] took in the land of Canaan, which [[people/Eleazar|Eleazar]] the priest, and [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], and the heads of the fathers' [houses] of the tribes of the children of Israel, distributed to them, ^1

by the lot of their inheritance, as Yahweh commanded by [[people/Moses|Moses]], for the nine tribes, and for the half-tribe. ^2

For [[people/Moses|Moses]] had given the inheritance of the two tribes and the half-tribe beyond the Jordan:  but to the Levites he gave no inheritance among them. ^3

For the children of [[people/Joseph|Joseph]] were two tribes, Manasseh and Ephraim: and they gave no portion to the Levites in the land, save cities to dwell in, with the suburbs of it for their livestock and for their substance. ^4

As Yahweh commanded [[people/Moses|Moses]], so the children of [[people/Jacob|Israel]] did; and they divided the land. ^5

Then the children of [[people/Judah|Judah]] drew near to [[people/Joshua|Joshua]] in Gilgal: and [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]] the Kenizzite said to him, You know the thing that Yahweh spoke to [[people/Moses|Moses]] the [[people/Moses|man of God]] concerning me and concerning you in Kadesh Barnea. ^6

Forty years old was I when [[people/Moses|Moses]] the servant of Yahweh sent me from Kadesh Barnea to spy out the land; and I brought him word again as it was in my heart. ^7

Nevertheless my brothers who went up with me made the heart of the people melt; but I wholly followed Yahweh my God. ^8

[[people/Moses|Moses]] swore on that day, saying, Surely the land whereon your foot has trodden shall be an inheritance to you and to your children forever, because you have wholly followed Yahweh my God. ^9

Now, behold, Yahweh has kept me alive, as he spoke, these forty-five years, from the time that Yahweh spoke this word to [[people/Moses|Moses]], while Israel walked in the wilderness: and now, behold, I am this day eighty-five years old. ^10

As yet I am as strong this day as I as in the day that [[people/Moses|Moses]] sent me: as my strength was then, even so is my strength now, for war, and to go out and to come in. ^11

Now therefore give me this hill country, of which Yahweh spoke in that day; for you heard in that day how the Anakim were there, and cities great and fortified:  it may be that Yahweh will be with me, and I shall drive them out, as Yahweh spoke. ^12

[[people/Joshua|Joshua]] blessed him; and he gave Hebron to [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]] for an inheritance. ^13

Therefore Hebron became the inheritance of [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]] the Kenizzite to this day; because that he wholly followed Yahweh, the God of Israel. ^14

Now the name of Hebron before was Kiriath Arba; [which Arba was] the greatest man among the Anakim. The land had rest from war. ^15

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