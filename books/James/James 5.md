---
type: chapter
book: James 
book_id: 59 
chapter: 5
verses: 20
---
# James 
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
## Chapter 5
Come now, you rich, weep and howl for your miseries that are coming on you. ^1

Your riches are corrupted and your garments are moth-eaten. ^2

Your gold and your silver are corroded, and their corrosion will be for a testimony against you, and will eat your flesh like fire. You have laid up your treasure in the last days. ^3

Behold, the wages of the laborers who mowed your fields, which you have kept back by fraud, cry out, and the cries of those who reaped have entered into the ears of the Lord of Armies{Greek: Sabaoth (for Hebrew:  Tze'va'ot)}. ^4

You have lived delicately on the earth, and taken your pleasure. You have nourished your hearts as in a day of slaughter. ^5

You have condemned, you have murdered the righteous one. He doesn't resist you. ^6

Be patient therefore, brothers, until the coming of the [[people/YHVH|Lord]]. Behold, the farmer waits for the precious fruit of the earth, being patient over it, until it receives the early and late rain. ^7

You also be patient.  Establish your hearts, for the coming of the [[people/YHVH|Lord]] is at hand. ^8

Don't grumble, brothers, against one another, so that you won't be judged.  Behold, the judge stands at the door. ^9

Take, brothers, for an example of suffering and of patience, the prophets who spoke in the name of the Lord. ^10

Behold, we call them blessed who endured.  You have heard of the patience of [[people/Job|Job]], and have seen the Lord in the outcome, and how the Lord is full of compassion and mercy. ^11

But above all things, my brothers, don't swear, neither by heaven, nor by the earth, nor by any other oath; but let your "yes" be "yes," and your "no," "no;" so that you don't fall into hypocrisy.{TR reads "under judgment" instead of "into hypocrisy"} ^12

Is any among you suffering?  Let him pray.  Is any cheerful? Let him sing praises. ^13

Is any among you sick?  Let him call for the elders of the assembly, and let them pray over him, anointing him with oil in the name of the Lord, ^14

and the prayer of faith will heal him who is sick, and the Lord will raise him up.  If he has committed sins, he will be forgiven. ^15

Confess your offenses to one another, and pray for one another, that you may be healed.  The insistent prayer of a righteous person is powerfully effective. ^16

[[people/Elijah|Elijah]] was a man with a nature like ours, and he prayed earnestly that it might not rain, and it didn't rain on the earth for three years and six months. ^17

He prayed again, and the sky gave rain, and the earth brought forth its fruit. ^18

Brothers, if any among you wanders from the truth, and someone turns him back, ^19

let him know that he who turns a sinner from the error of his way will save a soul from death, and will cover a multitude of sins. ^20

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