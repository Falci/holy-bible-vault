---
type: chapter
book: Hosea 
book_id: 28 
chapter: 8
verses: 14
---
# Hosea 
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
## Chapter 8
"Put the trumpet to your lips!  Something like an eagle is over Yahweh's house, because they have broken my covenant, and rebelled against my law. ^1

They cry to me, 'My [[people/YHVH|God]], we Israel acknowledge you!' ^2

Israel has cast off that which is good.  The enemy will pursue him. ^3

They have set up kings, but not by me.  They have made princes, and I didn't approve.  Of their silver and their gold they have made themselves idols, that they may be cut off. ^4

Let Samaria throw out his calf idol!  My anger burns against them! How long will it be until they are capable of purity? ^5

For this is even from Israel!  The workman made it, and it is no [[people/YHVH|God]]; indeed, the calf of Samaria shall be broken in pieces. ^6

For they sow the wind, and they will reap the whirlwind. He has no standing grain.  The stalk will yield no head. If it does yield, strangers will swallow it up. ^7

Israel is swallowed up.  Now they are among the nations like a worthless thing. ^8

For they have gone up to Assyria, like a wild donkey wandering alone. Ephraim has hired lovers for himself. ^9

But although they sold themselves among the nations, I will now gather them; and they begin to waste away because of the oppression of the king of mighty ones. ^10

Because Ephraim has multiplied altars for sinning, they became for him altars for sinning. ^11

I wrote for him the many things of my law; but they were regarded as a strange thing. ^12

As for the sacrifices of my offerings, they sacrifice flesh and eat it; But Yahweh doesn't accept them. Now he will remember their iniquity, and punish their sins. They will return to Egypt. ^13

For [[people/Jacob|Israel]] has forgotten his [[people/YHVH|Maker]] and built palaces; and [[people/Judah|Judah]] has multiplied fortified cities; but I will send a fire on his cities, and it will devour its fortresses." ^14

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