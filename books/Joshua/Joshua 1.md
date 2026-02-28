---
type: chapter
book: Joshua 
book_id: 6 
chapter: 1
verses: 18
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
## Chapter 1
Now it happened after the death of [[people/Moses|Moses]] the servant of Yahweh, that Yahweh spoke to [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], Moses' servant, saying, ^1

Moses my servant is dead; now therefore arise, go over this Jordan, you, and all this people, to the land which I give to them, even to the children of [[people/Jacob|Israel]]. ^2

I have given you every place that the sole of your foot will tread on, as I told [[people/Moses|Moses]]. ^3

From the wilderness, and this Lebanon, even to the great river, the river Euphrates, all the land of the Hittites, and to the great sea toward the going down of the sun, shall be your border. ^4

No man will be able to stand before you all the days of your life. As I was with [[people/Moses|Moses]], so I will be with you.  I will not fail you nor forsake you. ^5

Be strong and of good courage; for you shall cause this people to inherit the land which I swore to their fathers to give them. ^6

Only be strong and very courageous, to observe to do according to all the law, which Moses my servant commanded you. Don't turn from it to the right hand or to the left, that you may have good success wherever you go. ^7

This book of the law shall not depart out of your mouth, but you shall meditate on it day and night, that you may observe to do according to all that is written therein: for then you shall make your way prosperous, and then you shall have good success. ^8

Haven't I commanded you?  Be strong and of good courage. Don't be afraid, neither be dismayed:  for Yahweh your God is with you wherever you go. ^9

Then [[people/Joshua|Joshua]] commanded the officers of the people, saying, ^10

"Pass through the midst of the camp, and command the people, saying, 'Prepare food; for within three days you are to pass over this Jordan, to go in to possess the land, which Yahweh your God gives you to possess it.'" ^11

[[people/Joshua|Joshua]] spoke to the Reubenites, and to the Gadites, and to the half-tribe of Manasseh, saying, ^12

"Remember the word which [[people/Moses|Moses]] the servant of Yahweh commanded you, saying, 'Yahweh your God gives you rest, and will give you this land. ^13

Your wives, your little ones, and your livestock, shall live in the land which [[people/Moses|Moses]] gave you beyond the Jordan; but you shall pass over before your brothers armed, all the mighty men of valor, and shall help them ^14

until Yahweh has given your brothers rest, as he has given you, and they have also possessed the land which Yahweh your God gives them.  Then you shall return to the land of your possession, and possess it, which [[people/Moses|Moses]] the servant of Yahweh gave you beyond the Jordan toward the sunrise.'" ^15

They answered [[people/Joshua|Joshua]], saying, "All that you have commanded us we will do, and wherever you send us we will go. ^16

Just as we listened to [[people/Moses|Moses]] in all things, so will we listen to you. Only may Yahweh your God be with you, as he was with Moses. ^17

Whoever rebels against your commandment, and doesn't listen to your words in all that you command him, he shall be put to death. Only be strong and of good courage." ^18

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