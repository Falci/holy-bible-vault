---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 27
verses: 12
---
# 1 Samuel 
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
## Chapter 27
[[people/David|David]] said in his heart, I shall now perish one day by the hand of [[people/Saul|Saul]]:  there is nothing better for me than that I should escape into the land of the Philistines; and Saul will despair of me, to seek me any more in all the borders of Israel: so shall I escape out of his hand. ^1

[[people/David|David]] arose, and passed over, he and the six hundred men who were with him, to [[people/Achish|Achish]] the son of [[people/Maoch|Maoch]], king of Gath. ^2

[[people/David|David]] lived with [[people/Achish|Achish]] at Gath, he and his men, every man with his household, even David with his two wives, [[people/Ahinoam_2|Ahinoam]] the Jezreelitess, and [[people/Abigail|Abigail]] the Carmelitess, [[people/Nabal|Nabal]]'s wife. ^3

It was told [[people/Saul|Saul]] that [[people/David|David]] was fled to Gath:  and he sought no more again for him. ^4

[[people/David|David]] said to [[people/Achish|Achish]], If now I have found favor in your eyes, let them give me a place in one of the cities in the country, that I may dwell there:  for why should your servant dwell in the royal city with you? ^5

Then [[people/Achish|Achish]] gave him Ziklag that day:  why Ziklag pertains to the kings of Judah to this day. ^6

The number of the days that [[people/David|David]] lived in the country of the Philistines was a full year and four months. ^7

[[people/David|David]] and his men went up, and made a raid on the Geshurites, and the Girzites, and the Amalekites; for those [nations] were the inhabitants of the land, who were of old, as you go to Shur, even to the land of Egypt. ^8

[[people/David|David]] struck the land, and saved neither man nor woman alive, and took away the sheep, and the oxen, and the donkeys, and the camels, and the clothing; and he returned, and came to [[people/Achish|Achish]]. ^9

[[people/Achish|Achish]] said, Against whom have you made a raid today? [[people/David|David]] said, Against the South of Judah, and against the South of the Jerahmeelites, and against the South of the Kenites. ^10

[[people/David|David]] saved neither man nor woman alive, to bring them to Gath, saying, Lest they should tell of us, saying, So did David, and so has been his manner all the while he has lived in the country of the Philistines. ^11

[[people/Achish|Achish]] believed [[people/David|David]], saying, He has made his people Israel utterly to abhor him; therefore he shall be my servant forever. ^12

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