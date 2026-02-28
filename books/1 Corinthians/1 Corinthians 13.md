---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 13
verses: 13
---
# 1 Corinthians 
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
## Chapter 13
If I speak with the languages of men and of angels, but don't have love, I have become sounding brass, or a clanging cymbal. ^1

If I have the gift of prophecy, and know all mysteries and all knowledge; and if I have all faith, so as to remove mountains, but don't have love, I am nothing. ^2

If I dole out all my goods to feed the poor, and if I give my body to be burned, but don't have love, it profits me nothing. ^3

Love is patient and is kind; love doesn't envy. Love doesn't brag, is not proud, ^4

doesn't behave itself inappropriately, doesn't seek its own way, is not provoked, takes no account of evil; ^5

doesn't rejoice in unrighteousness, but rejoices with the truth; ^6

bears all things, believes all things, hopes all things, endures all things. ^7

Love never fails.  But where there are prophecies, they will be done away with.  Where there are various languages, they will cease. Where there is knowledge, it will be done away with. ^8

For we know in part, and we prophesy in part; ^9

but when that which is complete has come, then that which is partial will be done away with. ^10

When I was a child, I spoke as a child, I felt as a child, I thought as a child.  Now that I have become a man, I have put away childish things. ^11

For now we see in a mirror, dimly, but then face to face. Now I know in part, but then I will know fully, even as I was also fully known. ^12

But now faith, hope, and love remain--these three. The greatest of these is love. ^13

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