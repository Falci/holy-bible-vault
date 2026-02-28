---
type: chapter
book: Job 
book_id: 18 
chapter: 2
verses: 13
---
# Job 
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
## Chapter 2
Again it happened on the day when the [[people/YHVH|God]]'s sons came to present themselves before Yahweh, that [[people/Satan|Satan]] came also among them to present himself before Yahweh. ^1

Yahweh said to [[people/Satan|Satan]], "Where have you come from?" Satan answered Yahweh, and said, "From going back and forth in the earth, and from walking up and down in it." ^2

Yahweh said to [[people/Satan|Satan]], "Have you considered my servant Job?  For there is none like him in the earth, a blameless and an upright man, one who fears [[people/YHVH|God]], and turns away from evil.  He still maintains his integrity, although you incited me against him, to ruin him without cause." ^3

[[people/Satan|Satan]] answered Yahweh, and said, "Skin for skin.  Yes, all that a man has he will give for his life. ^4

But put forth your hand now, and touch his bone and his flesh, and he will renounce you to your face." ^5

Yahweh said to [[people/Satan|Satan]], "Behold, he is in your hand. Only spare his life." ^6

So [[people/Satan|Satan]] went forth from the presence of Yahweh, and struck [[people/Job|Job]] with painful sores from the sole of his foot to his head. ^7

He took for himself a potsherd to scrape himself with, and he sat among the ashes. ^8

Then his wife said to him, "Do you still maintain your integrity? Renounce [[people/YHVH|God]], and die." ^9

But he said to her, "You speak as one of the foolish women would speak.  What?  Shall we receive good at the hand of [[people/YHVH|God]], and shall we not receive evil?"  In all this [[people/Job|Job]] didn't sin with his lips. ^10

Now when [[people/Job|Job]]'s three friends heard of all this evil that had come on him, they each came from his own place: [[people/Eliphaz_2|Eliphaz]] the Temanite, [[people/Bildad|Bildad]] the Shuhite, and [[people/Zophar|Zophar]] the Naamathite, and they made an appointment together to come to sympathize with him and to comfort him. ^11

When they lifted up their eyes from a distance, and didn't recognize him, they raised their voices, and wept; and they each tore his robe, and sprinkled dust on their heads toward the sky. ^12

So they sat down with him on the ground seven days and seven nights, and none spoke a word to him, for they saw that his grief was very great. ^13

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