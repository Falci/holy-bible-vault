---
type: chapter
book: Acts 
book_id: 44 
chapter: 24
verses: 27
---
# Acts 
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
## Chapter 24
After five days, the high priest, [[people/Ananias_3|Ananias]], came down with certain elders and an orator, one [[people/Tertullus|Tertullus]]. They informed the governor against [[people/Saul_2|Paul]]. ^1

When he was called, [[people/Tertullus|Tertullus]] began to accuse him, saying, "Seeing that by you we enjoy much peace, and that excellent measures are coming to this nation, ^2

we accept it in all ways and in all places, most excellent [[people/Felix|Felix]], with all thankfulness. ^3

But, that I don't delay you, I entreat you to bear with us and hear a few words. ^4

For we have found this man to be a plague, an instigator of insurrections among all the Jews throughout the world, and a ringleader of the sect of the Nazarenes. ^5

He even tried to profane the temple, and we arrested him.{TR adds "We wanted to judge him according to our law,"} ^6

{TR adds "but the commanding officer, [[people/Claudius_2|Lysias]], came by and with great violence took him out of our hands,"} ^7

{TR adds "commanding his accusers to come to you."}By examining him yourself you may ascertain all these things of which we accuse him." ^8

The Jews also joined in the attack, affirming that these things were so. ^9

When the governor had beckoned to him to speak, [[people/Saul_2|Paul]] answered, "Because I know that you have been a judge of this nation for many years, I cheerfully make my defense, ^10

seeing that you can recognize that it is not more than twelve days since I went up to worship at Jerusalem. ^11

In the temple they didn't find me disputing with anyone or stirring up a crowd, either in the synagogues, or in the city. ^12

Nor can they prove to you the things of which they now accuse me. ^13

But this I confess to you, that after the Way, which they call a sect, so I serve the God of our fathers, believing all things which are according to the law, and which are written in the prophets; ^14

having hope toward [[people/YHVH|God]], which these also themselves look for, that there will be a resurrection of the dead, both of the just and unjust. ^15

Herein I also practice always having a conscience void of offense toward [[people/YHVH|God]] and men. ^16

Now after some years, I came to bring gifts for the needy to my nation, and offerings; ^17

amid which certain Jews from Asia found me purified in the temple, not with a mob, nor with turmoil. ^18

They ought to have been here before you, and to make accusation, if they had anything against me. ^19

Or else let these men themselves say what injustice they found in me when I stood before the council, ^20

unless it is for this one thing that I cried standing among them, 'Concerning the resurrection of the dead I am being judged before you today!'" ^21

But [[people/Felix|Felix]], having more exact knowledge concerning the Way, deferred them, saying, "When [[people/Claudius_2|Lysias]], the commanding officer, comes down, I will decide your case." ^22

He ordered the centurion that Paul should be kept in custody, and should have some privileges, and not to forbid any of his friends to serve him or to visit him. ^23

But after some days, [[people/Felix|Felix]] came with [[people/Drusilla|Drusilla]], his wife, who was a Jewess, and sent for [[people/Saul_2|Paul]], and heard him concerning the faith in [[people/YHVH|Christ Jesus]]. ^24

As he reasoned about righteousness, self-control, and the judgment to come, [[people/Felix|Felix]] was terrified, and answered, "Go your way for this time, and when it is convenient for me, I will summon you." ^25

Meanwhile, he also hoped that money would be given to him by [[people/Saul_2|Paul]], that he might release him.  Therefore also he sent for him more often, and talked with him. ^26

But when two years were fulfilled, [[people/Felix|Felix]] was succeeded by [[people/Porcius|Porcius Festus]], and desiring to gain favor with the Jews, Felix left [[people/Saul_2|Paul]] in bonds. ^27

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