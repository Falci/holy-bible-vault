---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 1
verses: 17
---
# 2 Chronicles 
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
[[people/Solomon|Solomon]] the son of [[people/David|David]] was strengthened in his kingdom, and Yahweh his God was with him, and magnified him exceedingly. ^1

[[people/Solomon|Solomon]] spoke to all Israel, to the captains of thousands and of hundreds, and to the judges, and to every prince in all Israel, the heads of the fathers' [houses]. ^2

So [[people/Solomon|Solomon]], and all the assembly with him, went to the high place that was at Gibeon; for there was the tent of meeting of [[people/YHVH|God]], which [[people/Moses|Moses]] the servant of Yahweh had made in the wilderness. ^3

But [[people/David|David]] had brought the ark of [[people/YHVH|God]] up from Kiriath Jearim to the place that David had prepared for it; for he had pitched a tent for it at Jerusalem. ^4

Moreover the bronze altar, that [[people/Bezalel|Bezalel]] the son of [[people/Uri|Uri]], the son of [[people/Hur|Hur]], had made, was there before the tent of Yahweh: and [[people/Solomon|Solomon]] and the assembly were seeking counsel there. ^5

[[people/Solomon|Solomon]] went up there to the bronze altar before Yahweh, which was at the tent of meeting, and offered one thousand burnt offerings on it. ^6

In that night God appeared to [[people/Solomon|Solomon]], and said to him, "Ask what I shall give you." ^7

[[people/Solomon|Solomon]] said to God, You have shown great loving kindness to [[people/David|David]] my father, and have made me king in his place. ^8

Now, Yahweh God, let your promise to [[people/David|David]] my father be established; for you have made me king over a people like the dust of the earth in multitude. ^9

Give me now wisdom and knowledge, that I may go out and come in before this people; for who can judge this your people, that is so great? ^10

God said to [[people/Solomon|Solomon]], Because this was in your heart, and you have not asked riches, wealth, or honor, nor the life of those who hate you, neither yet have asked long life; but have asked wisdom and knowledge for yourself, that you may judge my people, over whom I have made you king: ^11

wisdom and knowledge is granted to you; and I will give you riches, and wealth, and honor, such as none of the kings have had who have been before you; neither shall there any after you have the like. ^12

So [[people/Solomon|Solomon]] came from the high place that was at Gibeon, from before the tent of meeting, to Jerusalem; and he reigned over Israel. ^13

[[people/Solomon|Solomon]] gathered chariots and horsemen:  and he had one thousand four hundred chariots, and twelve thousand horsemen, that he placed in the chariot cities, and with the king at Jerusalem. ^14

The king made silver and gold to be in Jerusalem as stones, and cedars made he to be as the sycamore trees that are in the lowland, for abundance. ^15

The horses which [[people/Solomon|Solomon]] had were brought out of Egypt and from Kue; the king's merchants purchased them from Kue. ^16

They brought up and brought out of Egypt a chariot for six hundred pieces of silver, and a horse for one hundred fifty: and so for all the kings of the Hittites, and the kings of Syria, did they bring them out by their means. ^17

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