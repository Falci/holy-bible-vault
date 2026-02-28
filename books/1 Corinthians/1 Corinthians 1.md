---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 1
verses: 31
---
# 1 Corinthians 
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
[[people/Saul_2|Paul]], called to be an apostle of [[people/YHVH|Jesus Christ]] through the will of [[people/YHVH|God]], and our brother [[people/Crispus|Sosthenes]], ^1

to the assembly of [[people/YHVH|God]] which is at Corinth; those who are sanctified in [[people/YHVH|Christ Jesus]], called to be saints, with all who call on the name of our [[people/YHVH|Lord Jesus Christ]] in every place, both theirs and ours: ^2

Grace to you and peace from [[people/YHVH_2|God our Father]] and the [[people/YHVH|Lord Jesus Christ]]. ^3

I always thank my [[people/YHVH|God]] concerning you, for the grace of God which was given you in [[people/YHVH|Christ Jesus]]; ^4

that in everything you were enriched in him, in all speech and all knowledge; ^5

even as the testimony of [[people/YHVH|Christ]] was confirmed in you: ^6

so that you come behind in no gift; waiting for the revelation of our [[people/YHVH|Lord Jesus Christ]]; ^7

who will also confirm you until the end, blameless in the day of our [[people/YHVH|Lord Jesus Christ]]. ^8

[[people/YHVH_2|God]] is faithful, through whom you were called into the fellowship of his [[people/YHVH|Son]], [[people/YHVH|Jesus Christ]], our [[people/YHVH|Lord]]. ^9

Now I beg you, brothers,{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} through the name of our Lord, Jesus Christ, that you all speak the same thing and that there be no divisions among you, but that you be perfected together in the same mind and in the same judgment. ^10

For it has been reported to me concerning you, my brothers, by those who are from [[people/Chloe|Chloe]]'s household, that there are contentions among you. ^11

Now I mean this, that each one of you says, "I follow [[people/Saul_2|Paul]]," "I follow [[people/Apollos|Apollos]]," "I follow [[people/Simon|Cephas]]," and, "I follow [[people/YHVH|Christ]]." ^12

Is [[people/YHVH|Christ]] divided?  Was [[people/Saul_2|Paul]] crucified for you? Or were you baptized into the name of Paul? ^13

I thank [[people/YHVH|God]] that I baptized none of you, except [[people/Crispus|Crispus]] and [[people/Gaius|Gaius]], ^14

so that no one should say that I had baptized you into my own name. ^15

(I also baptized the household of [[people/Stephanas|Stephanas]]; besides them, I don't know whether I baptized any other.) ^16

For [[people/YHVH|Christ]] sent me not to baptize, but to preach the Good News-- not in wisdom of words, so that the cross of Christ wouldn't be made void. ^17

For the word of the cross is foolishness to those who are dying, but to us who are saved it is the power of [[people/YHVH|God]]. ^18

For it is written, "I will destroy the wisdom of the wise, I will bring the discernment of the discerning to nothing."{Isaiah 29:14} ^19

Where is the wise?  Where is the scribe?  Where is the lawyer of this world?  Hasn't [[people/YHVH|God]] made foolish the wisdom of this world? ^20

For seeing that in the wisdom of [[people/YHVH|God]], the world through its wisdom didn't know God, it was God's good pleasure through the foolishness of the preaching to save those who believe. ^21

For Jews ask for signs, Greeks seek after wisdom, ^22

but we preach [[people/YHVH|Christ]] crucified; a stumbling block to Jews, and foolishness to Greeks, ^23

but to those who are called, both Jews and Greeks, [[people/YHVH|Christ]] is the power of [[people/YHVH|God]] and the wisdom of God. ^24

Because the foolishness of [[people/YHVH|God]] is wiser than men, and the weakness of God is stronger than men. ^25

For you see your calling, brothers, that not many are wise according to the flesh, not many mighty, and not many noble; ^26

but [[people/YHVH|God]] chose the foolish things of the world that he might put to shame those who are wise.  God chose the weak things of the world, that he might put to shame the things that are strong; ^27

and [[people/YHVH|God]] chose the lowly things of the world, and the things that are despised, and the things that are not, that he might bring to nothing the things that are: ^28

that no flesh should boast before [[people/YHVH|God]]. ^29

But of him, you are in [[people/YHVH|Christ Jesus]], who was made to us wisdom from [[people/YHVH|God]], and righteousness and sanctification, and redemption: ^30

that, according as it is written, "He who boasts, let him boast in the Lord."{Jeremiah 9:24} ^31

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