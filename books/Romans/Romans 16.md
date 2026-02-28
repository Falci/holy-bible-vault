---
type: chapter
book: Romans 
book_id: 45 
chapter: 16
verses: 27
---
# Romans 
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
## Chapter 16
I commend to you [[people/Phoebe|Phoebe]], our sister, who is a servant{or, deacon} of the assembly that is at Cenchreae, ^1

that you receive her in the [[people/YHVH|Lord]], in a way worthy of the saints, and that you assist her in whatever matter she may need from you, for she herself also has been a helper of many, and of my own self. ^2

Greet [[people/Priscilla|Prisca]] and [[people/Aquila|Aquila]], my fellow workers in [[people/YHVH|Christ Jesus]], ^3

who for my life, laid down their own necks; to whom not only I give thanks, but also all the assemblies of the Gentiles. ^4

Greet the assembly that is in their house.  Greet Epaenetus, my beloved, who is the first fruits of Achaia to [[people/YHVH|Christ]]. ^5

Greet [[people/Mary_6|Mary]], who labored much for us. ^6

Greet [[people/Andronicus|Andronicus]] and [[people/Junias|Junias]], my relatives and my fellow prisoners, who are notable among the apostles, who also were in [[people/YHVH|Christ]] before me. ^7

Greet Amplias, my beloved in the [[people/YHVH|Lord]]. ^8

Greet [[people/Urbanus|Urbanus]], our fellow worker in [[people/YHVH|Christ]], and [[people/Stachys|Stachys]], my beloved. ^9

Greet [[people/Apelles|Apelles]], the approved in [[people/YHVH|Christ]].  Greet those who are of the household of [[people/Aristobulus|Aristobulus]]. ^10

Greet Herodion, my kinsman.  Greet them of the household of [[people/Narcissus|Narcissus]], who are in the [[people/YHVH|Lord]]. ^11

Greet [[people/Tryphaena|Tryphaena]] and [[people/Tryphosa|Tryphosa]], who labor in the [[people/YHVH|Lord]]. Greet [[people/Persis|Persis]], the beloved, who labored much in the Lord. ^12

Greet [[people/Rufus|Rufus]], the chosen in the Lord, and his mother and mine. ^13

Greet Asyncritus, [[people/Phlegon|Phlegon]], [[people/Hermes|Hermes]], [[people/Patrobas|Patrobas]], [[people/Hermas|Hermas]], and the brothers{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} who are with them. ^14

Greet [[people/Philologus|Philologus]] and [[people/Julia|Julia]], [[people/Nereus|Nereus]] and his sister, and [[people/Olympas|Olympas]], and all the saints who are with them. ^15

Greet one another with a holy kiss.  The assemblies of [[people/YHVH|Christ]] greet you. ^16

Now I beg you, brothers, look out for those who are causing the divisions and occasions of stumbling, contrary to the doctrine which you learned, and turn away from them. ^17

For those who are such don't serve our [[people/YHVH|Lord]], Jesus [[people/YHVH|Christ]], but their own belly; and by their smooth and flattering speech, they deceive the hearts of the innocent. ^18

For your obedience has become known to all.  I rejoice therefore over you.  But I desire to have you wise in that which is good, but innocent in that which is evil. ^19

And the [[people/YHVH|God of peace]] will quickly crush [[people/Satan|Satan]] under your feet. The grace of our [[people/YHVH|Lord Jesus]] Christ be with you. ^20

[[people/Timothy|Timothy]], my fellow worker, greets you, as do [[people/Lucius_2|Lucius]], [[people/Jason|Jason]], and [[people/Sosipater|Sosipater]], my relatives. ^21

I, [[people/Tertius|Tertius]], who write the letter, greet you in the Lord. ^22

[[people/Gaius|Gaius]], my host and host of the whole assembly, greets you. [[people/Erastus_2|Erastus]], the treasurer of the city, greets you, as does [[people/Quartus|Quartus]], the brother. ^23

The grace of our [[people/YHVH|Lord Jesus Christ]] be with you all!  Amen. ^24

{See Romans 14:23} ^25

{See Romans 14:23} ^26

{See Romans 14:23} {TR places Romans 14:24-26 at the end of Romans instead of at the end of chapter 14, and numbers these verses 16:25-27.} ^27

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