---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 53
verses: 12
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
## Chapter 53
Who has believed our message?  To whom has the arm of Yahweh been revealed? ^1

For he grew up before him as a tender plant, and as a root out of dry ground.  He has no form nor comeliness. When we see him, there is no beauty that we should desire him. ^2

He was despised, and rejected by men; a man of suffering, and acquainted with disease.  He was despised as one from whom men hide their face; and we didn't respect him. ^3

Surely he has borne our sickness, and carried our suffering; yet we considered him plagued, struck by [[people/YHVH|God]], and afflicted. ^4

But he was pierced for our transgressions.  He was crushed for our iniquities.  The punishment that brought our peace was on him; and by his wounds we are healed. ^5

All we like sheep have gone astray.  Everyone has turned to his own way; and Yahweh has laid on him the iniquity of us all. ^6

He was oppressed, yet when he was afflicted he didn't open his mouth. As a lamb that is led to the slaughter, and as a sheep that before its shearers is mute, so he didn't open his mouth. ^7

He was taken away by oppression and judgment; and as for his generation, who considered that he was cut off out of the land of the living and stricken for the disobedience of my people? ^8

They made his grave with the wicked, and with a rich man in his death; although he had done no violence, neither was any deceit in his mouth. ^9

Yet it pleased Yahweh to bruise him.  He has caused him to suffer. When you make his soul an offering for sin, he shall see his seed. He shall prolong his days, and the pleasure of Yahweh shall prosper in his hand. ^10

After the suffering of his soul, he will see the light{So read the Dead Sea Scrolls and Septuagint. Masoretic Text omits "the light".} and be satisfied. My righteous servant will justify many by the knowledge of himself; and he will bear their iniquities. ^11

Therefore will I divide him a portion with the great, and he shall divide the spoil with the strong; because he poured out his soul to death, and was numbered with the transgressors; yet he bore the sin of many, and made intercession for the transgressors. ^12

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