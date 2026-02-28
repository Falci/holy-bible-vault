---
type: chapter
book: Zechariah 
book_id: 38 
chapter: 6
verses: 15
---
# Zechariah 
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
## Chapter 6
Again I lifted up my eyes, and saw, and behold, four chariots came out from between two mountains; and the mountains were mountains of brass. ^1

In the first chariot were red horses; in the second chariot black horses; ^2

in the third chariot white horses; and in the fourth chariot dappled horses, all of them powerful. ^3

Then I asked the angel who talked with me, "What are these, my lord?" ^4

The angel answered me, "These are the four winds of the sky, which go forth from standing before the [[people/YHVH|Lord of all the earth]]. ^5

The one with the black horses goes out toward the north country; and the white went out after them; and the dappled went forth toward the south country." ^6

The strong went out, and sought to go that they might walk back and forth through the earth:  and he said, "Go around and through the earth!"  So they walked back and forth through the earth. ^7

Then he called to me, and spoke to me, saying, "Behold, those who go toward the north country have quieted my spirit in the north country." ^8

The word of Yahweh came to me, saying, ^9

"Take of them of the captivity, even of [[people/Heldai_2|Heldai]], of [[people/Tobijah_2|Tobijah]], and of [[people/Jedaiah_6|Jedaiah]]; and come the same day, and go into the house of [[people/Josiah_2|Josiah]] the son of [[people/Zephaniah_4|Zephaniah]], where they have come from Babylon. ^10

Yes, take silver and gold, and make crowns, and set them on the head of [[people/Joshua_4|Joshua]] the son of [[people/Jehozadak_2|Jehozadak]], the high priest; ^11

and speak to him, saying, 'Thus says Yahweh of Armies, "Behold, the man whose name is the [[people/Joshua_4|Branch]]:  and he shall grow up out of his place; and he shall build the temple of Yahweh; ^12

even he shall build the temple of Yahweh; and he shall bear the glory, and shall sit and rule on his throne; and he shall be a priest on his throne; and the counsel of peace shall be between them both. ^13

The crowns shall be to Helem, and to [[people/Tobijah_2|Tobijah]], and to [[people/Jedaiah_6|Jedaiah]], and to [[people/Josiah_2|Hen]] the son of [[people/Zephaniah_4|Zephaniah]], for a memorial in the temple of Yahweh. ^14

Those who are far off shall come and build in the temple of Yahweh; and you shall know that Yahweh of Armies has sent me to you. This will happen, if you will diligently obey the voice of Yahweh your God."'" ^15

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