---
type: chapter
book: Song of Solomon 
book_id: 22 
chapter: 6
verses: 13
---
# Song of Solomon 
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
Where has your beloved gone, you fairest among women? Where has your beloved turned, that we may seek him with you? Beloved ^1

My beloved has gone down to his garden, to the beds of spices, to feed in the gardens, and to gather lilies. ^2

I am my beloved's, and my beloved is mine.  He browses among the lilies, ^3

You are beautiful, my love, as Tirzah, lovely as Jerusalem, awesome as an army with banners. ^4

Turn away your eyes from me, for they have overcome me. Your hair is like a flock of goats, that lie along the side of Gilead. ^5

Your teeth are like a flock of ewes, which have come up from the washing; of which every one has twins; none is bereaved among them. ^6

Your temples are like a piece of a pomegranate behind your veil. ^7

There are sixty queens, eighty concubines, and virgins without number. ^8

My dove, my perfect one, is unique.  She is her mother's only daughter.  She is the favorite one of her who bore her. The daughters saw her, and called her blessed; the queens and the concubines, and they praised her. ^9

Who is she who looks forth as the morning, beautiful as the moon, clear as the sun, and awesome as an army with banners? ^10

I went down into the nut tree grove, to see the green plants of the valley, to see whether the vine budded, and the pomegranates were in flower. ^11

Without realizing it, my desire set me with my royal people's chariots.  Friends ^12

Return, return, Shulammite!  Return, return, that we may gaze at you.  Lover Why do you desire to gaze at the Shulammite, as at the dance of Mahanaim? ^13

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