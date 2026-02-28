---
type: chapter
book: Deuteronomy 
book_id: 5 
chapter: 13
verses: 18
---
# Deuteronomy 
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
If there arise in the midst of you a prophet, or a dreamer of dreams, and he give you a sign or a wonder, ^1

and the sign or the wonder come to pass, of which he spoke to you, saying, Let us go after other gods, which you have not known, and let us serve them; ^2

you shall not listen to the words of that prophet, or to that dreamer of dreams:  for Yahweh your God proves you, to know whether you love Yahweh your God with all your heart and with all your soul. ^3

You shall walk after Yahweh your God, and fear him, and keep his commandments, and obey his voice, and you shall serve him, and cleave to him. ^4

That prophet, or that dreamer of dreams, shall be put to death, because he has spoken rebellion against Yahweh your God, who brought you out of the land of Egypt, and redeemed you out of the house of bondage, to draw you aside out of the way which Yahweh your God commanded you to walk in. So shall you put away the evil from the midst of you. ^5

If your brother, the son of your mother, or your son, or your daughter, or the wife of your bosom, or your friend, who is as your own soul, entice you secretly, saying, Let us go and serve other gods, which you have not known, you, nor your fathers; ^6

of the gods of the peoples who are round about you, near to you, or far off from you, from the one end of the earth even to the other end of the earth; ^7

you shall not consent to him, nor listen to him; neither shall your eye pity him, neither shall you spare, neither shall you conceal him: ^8

but you shall surely kill him; your hand shall be first on him to put him to death, and afterwards the hand of all the people. ^9

You shall stone him to death with stones, because he has sought to draw you away from Yahweh your God, who brought you out of the land of Egypt, out of the house of bondage. ^10

All Israel shall hear, and fear, and shall not do any more such wickedness as this is in the midst of you. ^11

If you shall hear tell concerning one of your cities, which Yahweh your God gives you to dwell there, saying, ^12

Certain base fellows are gone out from the midst of you, and have drawn away the inhabitants of their city, saying, Let us go and serve other gods, which you have not known; ^13

then shall you inquire, and make search, and ask diligently; and, behold, if it be truth, and the thing certain, that such abomination is done in the midst of you, ^14

you shall surely strike the inhabitants of that city with the edge of the sword, destroying it utterly, and all that is therein and the livestock of it, with the edge of the sword. ^15

You shall gather all the spoil of it into the midst of the street of it, and shall burn with fire the city, and all the spoil of it every whit, to Yahweh your God: and it shall be a heap forever; it shall not be built again. ^16

There shall cleave nothing of the devoted thing to your hand; that Yahweh may turn from the fierceness of his anger, and show you mercy, and have compassion on you, and multiply you, as he has sworn to your fathers; ^17

when you shall listen to the voice of Yahweh your God, to keep all his commandments which I command you this day, to do that which is right in the eyes of Yahweh your God. ^18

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