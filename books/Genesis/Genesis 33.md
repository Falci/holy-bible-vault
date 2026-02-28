---
type: chapter
book: Genesis 
book_id: 1 
chapter: 33
verses: 20
---
# Genesis 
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
## Chapter 33
[[people/Jacob|Jacob]] lifted up his eyes, and looked, and, behold, [[people/Esau|Esau]] was coming, and with him four hundred men.  He divided the children between [[people/Leah|Leah]], [[people/Rachel|Rachel]], and the two handmaids. ^1

He put the handmaids and their children in front, [[people/Leah|Leah]] and her children after, and [[people/Rachel|Rachel]] and [[people/Joseph|Joseph]] at the rear. ^2

He himself passed over in front of them, and bowed himself to the ground seven times, until he came near to his brother. ^3

[[people/Esau|Esau]] ran to meet him, embraced him, fell on his neck, kissed him, and they wept. ^4

He lifted up his eyes, and saw the women and the children; and said, "Who are these with you?"  He said, "The children whom [[people/YHVH|God]] has graciously given your servant." ^5

Then the handmaids came near with their children, and they bowed themselves. ^6

[[people/Leah|Leah]] also and her children came near, and bowed themselves. After them, [[people/Joseph|Joseph]] came near with [[people/Rachel|Rachel]], and they bowed themselves. ^7

Esau said, "What do you mean by all this company which I met?" Jacob said, "To find favor in the sight of my lord." ^8

[[people/Esau|Esau]] said, "I have enough, my brother; let that which you have be yours." ^9

[[people/Jacob|Jacob]] said, "Please, no, if I have now found favor in your sight, then receive my present at my hand, because I have seen your face, as one sees the face of [[people/YHVH|God]], and you were pleased with me. ^10

Please take the gift that I brought to you, because [[people/YHVH|God]] has dealt graciously with me, and because I have enough." He urged him, and he took it. ^11

[[people/Esau|Esau]] said, "Let us take our journey, and let us go, and I will go before you." ^12

Jacob said to him, "My lord knows that the children are tender, and that the flocks and herds with me have their young, and if they overdrive them one day, all the flocks will die. ^13

Please let my lord pass over before his servant, and I will lead on gently, according to the pace of the livestock that are before me and according to the pace of the children, until I come to my lord to Seir." ^14

[[people/Esau|Esau]] said, "Let me now leave with you some of the folk who are with me."  He said, "Why?  Let me find favor in the sight of my lord." ^15

So [[people/Esau|Esau]] returned that day on his way to Seir. ^16

[[people/Jacob|Jacob]] traveled to Succoth, built himself a house, and made shelters for his livestock.  Therefore the name of the place is called Succoth.{succoth means shelters or booths.} ^17

[[people/Jacob|Jacob]] came in peace to the city of Shechem, which is in the land of Canaan, when he came from Paddan Aram; and encamped before the city. ^18

He bought the parcel of ground where he had spread his tent, at the hand of the children of [[people/Hamor|Hamor]], [[people/Shechem|Shechem]]'s father, for one hundred pieces of money. ^19

He erected an altar there, and called it El Elohe Israel.{El Elohe Israel means "God, the God of Israel" or "The God of Israel is mighty."} ^20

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