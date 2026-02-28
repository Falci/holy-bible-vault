---
type: chapter
book: Genesis 
book_id: 1 
chapter: 38
verses: 30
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
## Chapter 38
It happened at that time, that [[people/Judah|Judah]] went down from his brothers, and visited a certain [[people/Hirah|Adullamite]], whose name was [[people/Hirah|Hirah]]. ^1

[[people/Judah|Judah]] saw there a daughter of a certain Canaanite whose name was [[people/Shua|Shua]].  He took her, and went in to her. ^2

She conceived, and bore a son; and he named him [[people/Er|Er]]. ^3

She conceived again, and bore a son; and she named him [[people/Onan|Onan]]. ^4

She yet again bore a son, and named him [[people/Shelah_2|Shelah]]: and he was at Chezib, when she bore him. ^5

[[people/Judah|Judah]] took a wife for Er, his firstborn, and her name was [[people/Tamar|Tamar]]. ^6

[[people/Er|Er]], [[people/Judah|Judah]]'s firstborn, was wicked in the sight of Yahweh. Yahweh killed him. ^7

[[people/Judah|Judah]] said to [[people/Onan|Onan]], "Go in to your brother's wife, and perform the duty of a husband's brother to her, and raise up seed to your brother." ^8

[[people/Onan|Onan]] knew that the seed wouldn't be his; and it happened, when he went in to his brother's wife, that he spilled it on the ground, lest he should give seed to his brother. ^9

The thing which he did was evil in the sight of Yahweh, and he killed him also. ^10

Then [[people/Judah|Judah]] said to [[people/Tamar|Tamar]], his daughter-in-law, "Remain a widow in your father's house, until [[people/Shelah_2|Shelah]], my son, is grown up;" for he said, "Lest he also die, like his brothers." Tamar went and lived in her father's house. ^11

After many days, Shua's daughter, the wife of [[people/Judah|Judah]], died. Judah was comforted, and went up to his sheepshearers to Timnah, he and his friend [[people/Hirah|Hirah]], the [[people/Hirah|Adullamite]]. ^12

It was told [[people/Tamar|Tamar]], saying, "Behold, your father-in-law is going up to Timnah to shear his sheep." ^13

She took off of her the garments of her widowhood, and covered herself with her veil, and wrapped herself, and sat in the gate of Enaim, which is by the way to Timnah; for she saw that [[people/Shelah_2|Shelah]] was grown up, and she wasn't given to him as a wife. ^14

When [[people/Judah|Judah]] saw her, he thought that she was a prostitute, for she had covered her face. ^15

He turned to her by the way, and said, "Please come, let me come in to you," for he didn't know that she was his daughter-in-law. She said, "What will you give me, that you may come in to me?" ^16

He said, "I will send you a kid of the goats from the flock." She said, "Will you give me a pledge, until you send it?" ^17

He said, "What pledge will I give you?"  She said, "Your signet and your cord, and your staff that is in your hand." He gave them to her, and came in to her, and she conceived by him. ^18

She arose, and went away, and put off her veil from her, and put on the garments of her widowhood. ^19

[[people/Judah|Judah]] sent the kid of the goats by the hand of his friend, the [[people/Hirah|Adullamite]], to receive the pledge from the woman's hand, but he didn't find her. ^20

Then he asked the men of her place, saying, "Where is the prostitute, that was at Enaim by the road?"  They said, "There has been no prostitute here." ^21

He returned to [[people/Judah|Judah]], and said, "I haven't found her; and also the men of the place said, 'There has been no prostitute here.'" ^22

[[people/Judah|Judah]] said, "Let her keep it, lest we be shamed.  Behold, I sent this kid, and you haven't found her." ^23

It happened about three months later, that it was told [[people/Judah|Judah]], saying, "[[people/Tamar|Tamar]], your daughter-in-law, has played the prostitute; and moreover, behold, she is with child by prostitution." Judah said, "Bring her forth, and let her be burnt." ^24

When she was brought forth, she sent to her father-in-law, saying, "By the man, whose these are, I am with child." She also said, "Please discern whose are these--the signet, and the cords, and the staff." ^25

[[people/Judah|Judah]] acknowledged them, and said, "She is more righteous than I, because I didn't give her to [[people/Shelah_2|Shelah]], my son." He knew her again no more. ^26

It happened in the time of her travail, that behold, twins were in her womb. ^27

When she travailed, one put out a hand, and the midwife took and tied a scarlet thread on his hand, saying, "This came out first." ^28

It happened, as he drew back his hand, that behold, his brother came out, and she said, "Why have you made a breach for yourself?" Therefore his name was called [[people/Perez|Perez]].{Perez means "breaking out."} ^29

Afterward his brother came out, that had the scarlet thread on his hand, and his name was called [[people/Zerah_3|Zerah]].{Zerah means "scarlet" or "brightness."} ^30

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