---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 48
verses: 22
---
# Isaiah 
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
## Chapter 48
Hear you this, house of [[people/Jacob|Jacob]], who are called by the name of [[people/Jacob|Israel]], and are come forth out of the waters of [[people/Judah|Judah]]; who swear by the name of Yahweh, and make mention of the [[people/YHVH|God of Israel]], but not in truth, nor in righteousness ^1

(for they call themselves of the holy city, and stay themselves on the [[people/YHVH|God of Israel]]; Yahweh of Armies is his name): ^2

I have declared the former things from of old; yes, they went forth out of my mouth, and I shown them:  suddenly I did them, and they happened. ^3

Because I knew that you are obstinate, and your neck is an iron sinew, and your brow brass; ^4

therefore I have declared it to you from of old; before it came to pass I shown it you; lest you should say, My idol has done them, and my engraved image, and my molten image, has commanded them. ^5

You have heard it; see all this; and you, will you not declare it? I have shown you new things from this time, even hidden things, which you have not known. ^6

They are created now, and not from of old; and before this day you didn't hear them; lest you should say, Behold, I knew them. ^7

Yes, you didn't hear; yes, you didn't know; yes, from of old your ear was not opened:  for I knew that you did deal very treacherously, and was called a transgressor from the womb. ^8

For my name's sake will I defer my anger, and for my praise will I refrain for you, that I not cut you off. ^9

Behold, I have refined you, but not as silver; I have chosen you in the furnace of affliction. ^10

For my own sake, for my own sake, will I do it; for how should [my name] be profaned? and my glory I will not give to another. ^11

Listen to me, O [[people/Jacob|Jacob]], and [[people/Jacob|Israel]] my called:  I am he; I am the first, I also am the last. ^12

Yes, my hand has laid the foundation of the earth, and my right hand has spread out the heavens:  when I call to them, they stand up together. ^13

Assemble yourselves, all you, and hear; who among them has declared these things?  He whom Yahweh loves shall perform his pleasure on Babylon, and his arm [shall be on] the Chaldeans. ^14

I, even I, have spoken; yes, I have called him; I have brought him, and he shall make his way prosperous. ^15

Come you near to me, hear you this; from the beginning I have not spoken in secret; from the time that it was, there am I: and now the Lord Yahweh has sent me, and his Spirit. ^16

Thus says Yahweh, your [[people/YHVH|Redeemer]], the [[people/YHVH|Holy One of Israel]]:  I am Yahweh your God, who teaches you to profit, who leads you by the way that you should go. ^17

Oh that you had listened to my commandments! then had your peace been as a river, and your righteousness as the waves of the sea: ^18

your seed also had been as the sand, and the offspring of your body like the grains of it:  his name would not be cut off nor destroyed from before me. ^19

Go you forth from Babylon, flee you from the Chaldeans; with a voice of singing declare you, tell this, utter it even to the end of the earth:  say you, Yahweh has redeemed his servant Jacob. ^20

They didn't thirst when he led them through the deserts; he caused the waters to flow out of the rock for them; he split the rock also, and the waters gushed out. ^21

There is no peace, says Yahweh, to the wicked. ^22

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