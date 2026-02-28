---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 7
verses: 27
---
# Proverbs 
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
## Chapter 7
My son, keep my words.  Lay up my commandments within you. ^1

Keep my commandments and live!  Guard my teaching as the apple of your eye. ^2

Bind them on your fingers.  Write them on the tablet of your heart. ^3

Tell wisdom, "You are my sister."  Call understanding your relative, ^4

that they may keep you from the strange woman, from the foreigner who flatters with her words. ^5

For at the window of my house, I looked out through my lattice. ^6

I saw among the simple ones.  I discerned among the youths a young man void of understanding, ^7

passing through the street near her corner, he went the way to her house, ^8

in the twilight, in the evening of the day, in the middle of the night and in the darkness. ^9

Behold, there a woman met him with the attire of a prostitute, and with crafty intent. ^10

She is loud and defiant.  Her feet don't stay in her house. ^11

Now she is in the streets, now in the squares, and lurking at every corner. ^12

So she caught him, and kissed him.  With an impudent face she said to him: ^13

"Sacrifices of peace offerings are with me.  This day I have paid my vows. ^14

Therefore I came out to meet you, to diligently seek your face, and I have found you. ^15

I have spread my couch with carpets of tapestry, with striped cloths of the yarn of Egypt. ^16

I have perfumed my bed with myrrh, aloes, and cinnamon. ^17

Come, let's take our fill of loving until the morning. Let's solace ourselves with loving. ^18

For my husband isn't at home.  He has gone on a long journey. ^19

He has taken a bag of money with him.  He will come home at the full moon." ^20

With persuasive words, she led him astray.  With the flattering of her lips, she seduced him. ^21

He followed her immediately, as an ox goes to the slaughter, as a fool stepping into a noose. ^22

Until an arrow strikes through his liver, as a bird hurries to the snare, and doesn't know that it will cost his life. ^23

Now therefore, sons, listen to me.  Pay attention to the words of my mouth. ^24

Don't let your heart turn to her ways.  Don't go astray in her paths, ^25

for she has thrown down many wounded.  Yes, all her slain are a mighty army. ^26

Her house is the way to Sheol, going down to the chambers of death. ^27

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