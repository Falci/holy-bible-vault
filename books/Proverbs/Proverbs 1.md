---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 1
verses: 33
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
## Chapter 1
The proverbs of [[people/Solomon|Solomon]], the son of [[people/David|David]], king of Israel: ^1

to know wisdom and instruction; to discern the words of understanding; ^2

to receive instruction in wise dealing, in righteousness, justice, and equity; ^3

to give prudence to the simple, knowledge and discretion to the young man: ^4

that the wise man may hear, and increase in learning; that the man of understanding may attain to sound counsel: ^5

to understand a proverb, and parables, the words and riddles of the wise. ^6

The fear of Yahweh is the beginning of knowledge; but the foolish despise wisdom and instruction. ^7

My son, listen to your father's instruction, and don't forsake your mother's teaching: ^8

for they will be a garland to grace your head, and chains around your neck. ^9

My son, if sinners entice you, don't consent. ^10

If they say, "Come with us, Let's lay in wait for blood; let's lurk secretly for the innocent without cause; ^11

let's swallow them up alive like Sheol, and whole, like those who go down into the pit. ^12

We'll find all valuable wealth.  We'll fill our houses with spoil. ^13

You shall cast your lot among us.  We'll all have one purse." ^14

My son, don't walk in the way with them.  Keep your foot from their path, ^15

for their feet run to evil.  They hurry to shed blood. ^16

For in vain is the net spread in the sight of any bird: ^17

but these lay wait for their own blood.  They lurk secretly for their own lives. ^18

So are the ways of everyone who is greedy for gain. It takes away the life of its owners. ^19

Wisdom calls aloud in the street.  She utters her voice in the public squares. ^20

She calls at the head of noisy places.  At the entrance of the city gates, she utters her words: ^21

"How long, you simple ones, will you love simplicity? How long will mockers delight themselves in mockery, and fools hate knowledge? ^22

Turn at my reproof.  Behold, I will pour out my spirit on you. I will make known my words to you. ^23

Because I have called, and you have refused; I have stretched out my hand, and no one has paid attention; ^24

but you have ignored all my counsel, and wanted none of my reproof; ^25

I also will laugh at your disaster.  I will mock when calamity overtakes you; ^26

when calamity overtakes you like a storm, when your disaster comes on like a whirlwind; when distress and anguish come on you. ^27

Then will they call on me, but I will not answer. They will seek me diligently, but they will not find me; ^28

because they hated knowledge, and didn't choose the fear of Yahweh. ^29

They wanted none of my counsel.  They despised all my reproof. ^30

Therefore they will eat of the fruit of their own way, and be filled with their own schemes. ^31

For the backsliding of the simple will kill them. The careless ease of fools will destroy them. ^32

But whoever listens to me will dwell securely, and will be at ease, without fear of harm." ^33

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