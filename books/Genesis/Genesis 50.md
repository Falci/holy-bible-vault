---
type: chapter
book: Genesis 
book_id: 1 
chapter: 50
verses: 26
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
## Chapter 50
[[people/Joseph|Joseph]] fell on his father's face, wept on him, and kissed him. ^1

[[people/Joseph|Joseph]] commanded his servants, the physicians, to embalm his father; and the physicians embalmed [[people/Jacob|Israel]]. ^2

Forty days were fulfilled for him, for that is how many the days it takes to embalm.  The Egyptians wept for him for seventy days. ^3

When the days of weeping for him were past, [[people/Joseph|Joseph]] spoke to the house of [[people/Pharaoh_2|Pharaoh]], saying, "If now I have found favor in your eyes, please speak in the ears of Pharaoh, saying, ^4

'My father made me swear, saying, "Behold, I am dying.  Bury me in my grave which I have dug for myself in the land of Canaan." Now therefore, please let me go up and bury my father, and I will come again.'" ^5

[[people/Pharaoh_2|Pharaoh]] said, "Go up, and bury your father, just like he made you swear." ^6

[[people/Joseph|Joseph]] went up to bury his father; and with him went up all the servants of [[people/Pharaoh_2|Pharaoh]], the elders of his house, all the elders of the land of Egypt, ^7

all the house of [[people/Joseph|Joseph]], his brothers, and his father's house. Only their little ones, their flocks, and their herds, they left in the land of Goshen. ^8

There went up with him both chariots and horsemen. It was a very great company. ^9

They came to the threshing floor of Atad, which is beyond the Jordan, and there they lamented with a very great and sore lamentation. He mourned for his father seven days. ^10

When the inhabitants of the land, the Canaanites, saw the mourning in the floor of Atad, they said, "This is a grievous mourning by the Egyptians."  Therefore, the name of it was called Abel Mizraim, which is beyond the Jordan. ^11

His sons did to him just as he commanded them, ^12

for his sons carried him into the land of Canaan, and buried him in the cave of the field of Machpelah, which [[people/Abram|Abraham]] bought with the field, for a possession of a burial site, from [[people/Ephron|Ephron]] the Hittite, before Mamre. ^13

[[people/Joseph|Joseph]] returned into Egypt--he, and his brothers, and all that went up with him to bury his father, after he had buried his father. ^14

When [[people/Joseph|Joseph]]'s brothers saw that their father was dead, they said, "It may be that Joseph will hate us, and will fully pay us back for all of the evil which we did to him." ^15

They sent a message to [[people/Joseph|Joseph]], saying, "Your father commanded before he died, saying, ^16

'You shall tell [[people/Joseph|Joseph]], "Now please forgive the disobedience of your brothers, and their sin, because they did evil to you."' Now, please forgive the disobedience of the servants of the [[people/YHVH|God]] of your father."  Joseph wept when they spoke to him. ^17

His brothers also went and fell down before his face; and they said, "Behold, we are your servants." ^18

[[people/Joseph|Joseph]] said to them, "Don't be afraid, for am I in the place of [[people/YHVH|God]]? ^19

As for you, you meant evil against me, but [[people/YHVH|God]] meant it for good, to bring to pass, as it is this day, to save many people alive. ^20

Now therefore don't be afraid.  I will nourish you and your little ones."  He comforted them, and spoke kindly to them. ^21

[[people/Joseph|Joseph]] lived in Egypt, he, and his father's house. Joseph lived one hundred ten years. ^22

[[people/Joseph|Joseph]] saw [[people/Ephraim|Ephraim]]'s children to the third generation. The children also of [[people/Machir|Machir]], the son of [[people/Manasseh|Manasseh]], were born on Joseph's knees. ^23

[[people/Joseph|Joseph]] said to his brothers, "I am dying, but [[people/YHVH|God]] will surely visit you, and bring you up out of this land to the land which he swore to [[people/Abram|Abraham]], to [[people/Isaac|Isaac]], and to [[people/Jacob|Jacob]]." ^24

[[people/Joseph|Joseph]] took an oath of the children of [[people/Jacob|Israel]], saying, "[[people/YHVH|God]] will surely visit you, and you shall carry up my bones from here." ^25

So [[people/Joseph|Joseph]] died, being one hundred ten years old, and they embalmed him, and he was put in a coffin in Egypt. ^26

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