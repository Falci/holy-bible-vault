---
type: chapter
book: Job 
book_id: 18 
chapter: 20
verses: 29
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
## Chapter 20
Then [[people/Zophar|Zophar]] the Naamathite answered, ^1

"Therefore do my thoughts give answer to me, even by reason of my haste that is in me. ^2

I have heard the reproof which puts me to shame. The spirit of my understanding answers me. ^3

Don't you know this from old time, since man was placed on earth, ^4

that the triumphing of the wicked is short, the joy of the godless but for a moment? ^5

Though his height mount up to the heavens, and his head reach to the clouds, ^6

yet he shall perish forever like his own dung. Those who have seen him shall say, 'Where is he?' ^7

He shall fly away as a dream, and shall not be found. Yes, he shall be chased away like a vision of the night. ^8

The eye which saw him shall see him no more, neither shall his place any more see him. ^9

His children shall seek the favor of the poor.  His hands shall give back his wealth. ^10

His bones are full of his youth, but youth shall lie down with him in the dust. ^11

"Though wickedness is sweet in his mouth, though he hide it under his tongue, ^12

though he spare it, and will not let it go, but keep it still within his mouth; ^13

yet his food in his bowels is turned.  It is cobra venom within him. ^14

He has swallowed down riches, and he shall vomit them up again. [[people/YHVH|God]] will cast them out of his belly. ^15

He shall suck cobra venom.  The viper's tongue shall kill him. ^16

He shall not look at the rivers, the flowing streams of honey and butter. ^17

That for which he labored he shall restore, and shall not swallow it down.  According to the substance that he has gotten, he shall not rejoice. ^18

For he has oppressed and forsaken the poor.  He has violently taken away a house, and he shall not build it up. ^19

"Because he knew no quietness within him, he shall not save anything of that in which he delights. ^20

There was nothing left that he didn't devour, therefore his prosperity shall not endure. ^21

In the fullness of his sufficiency, distress shall overtake him. The hand of everyone who is in misery shall come on him. ^22

When he is about to fill his belly, [[people/YHVH|God]] will cast the fierceness of his wrath on him.  It will rain on him while he is eating. ^23

He shall flee from the iron weapon.  The bronze arrow shall strike him through. ^24

He draws it forth, and it comes out of his body. Yes, the glittering point comes out of his liver. Terrors are on him. ^25

All darkness is laid up for his treasures.  An unfanned fire shall devour him.  It shall consume that which is left in his tent. ^26

The heavens shall reveal his iniquity.  The earth shall rise up against him. ^27

The increase of his house shall depart.  They shall rush away in the day of his wrath. ^28

This is the portion of a wicked man from [[people/YHVH|God]], the heritage appointed to him by God." ^29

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