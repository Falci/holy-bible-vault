---
type: chapter
book: Revelation 
book_id: 66 
chapter: 2
verses: 29
---
# Revelation 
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
"To the angel of the assembly in Ephesus write: "He who holds the seven stars in his right hand, he who walks among the seven golden lampstands says these things: ^1

"I know your works, and your toil and perseverance, and that you can't tolerate evil men, and have tested those who call themselves apostles, and they are not, and found them false. ^2

You have perseverance and have endured for my name's sake, and have{TR adds "have labored and"} not grown weary. ^3

But I have this against you, that you left your first love. ^4

Remember therefore from where you have fallen, and repent and do the first works; or else I am coming to you swiftly, and will move your lampstand out of its place, unless you repent. ^5

But this you have, that you hate the works of the Nicolaitans, which I also hate. ^6

He who has an ear, let him hear what the Spirit says to the assemblies.  To him who overcomes I will give to eat of the tree of life, which is in the Paradise of my [[people/YHVH|God]]. ^7

"To the angel of the assembly in Smyrna write: "The first and the last, who was dead, and has come to life says these things: ^8

"I know your works, oppression, and your poverty (but you are rich), and the blasphemy of those who say they are Jews, and they are not, but are a synagogue of [[people/Satan|Satan]]. ^9

Don't be afraid of the things which you are about to suffer. Behold, [[people/Satan|the devil]] is about to throw some of you into prison, that you may be tested; and you will have oppression for ten days. Be faithful to death, and I will give you the crown of life. ^10

He who has an ear, let him hear what the Spirit says to the assemblies.  He who overcomes won't be harmed by the second death. ^11

"To the angel of the assembly in Pergamum write: "He who has the sharp two-edged sword says these things: ^12

"I know your works and where you dwell, where [[people/Satan|Satan]]'s throne is. You hold firmly to my name, and didn't deny my faith in the days of [[people/Antipas|Antipas]] my witness, my faithful one, who was killed among you, where Satan dwells. ^13

But I have a few things against you, because you have there some who hold the teaching of [[people/Balaam|Balaam]], who taught [[people/Balak|Balak]] to throw a stumbling block before the children of [[people/Jacob|Israel]], to eat things sacrificed to idols, and to commit sexual immorality. ^14

So you also have some who hold to the teaching of the Nicolaitans likewise{TR reads "which I hate" instead of "likewise"}. ^15

Repent therefore, or else I am coming to you quickly, and I will make war against them with the sword of my mouth. ^16

He who has an ear, let him hear what the Spirit says to the assemblies.  To him who overcomes, to him I will give of the hidden manna,{Manna is supernatural food, named after the Hebrew for "What is it?". See Exodus 11:7-9.} and I will give him a white stone, and on the stone a new name written, which no one knows but he who receives it. ^17

"To the angel of the assembly in Thyatira write: "The [[people/YHVH|Son of God]], who has his eyes like a flame of fire, and his feet are like burnished brass, says these things: ^18

"I know your works, your love, faith, service, patient endurance, and that your last works are more than the first. ^19

But I have this against you, that you tolerate your{TR, NU read "that" instead of "your"} woman, [[people/Jezebel_2|Jezebel]], who calls herself a prophetess. She teaches and seduces my servants to commit sexual immorality, and to eat things sacrificed to idols. ^20

I gave her time to repent, but she refuses to repent of her sexual immorality. ^21

Behold, I will throw her into a bed, and those who commit adultery with her into great oppression, unless they repent of her works. ^22

I will kill her children with Death, and all the assemblies will know that I am he who searches the minds and hearts. I will give to each one of you according to your deeds. ^23

But to you I say, to the rest who are in Thyatira, as many as don't have this teaching, who don't know what some call 'the deep things of [[people/Satan|Satan]],' to you I say, I am not putting any other burden on you. ^24

Nevertheless, hold firmly that which you have, until I come. ^25

He who overcomes, and he who keeps my works to the end, to him I will give authority over the nations. ^26

He will rule them with a rod of iron, shattering them like clay pots;{Psalm 2:9} as I also have received of my [[people/YHVH_2|Father]]: ^27

and I will give him the morning star. ^28

He who has an ear, let him hear what the Spirit says to the assemblies. ^29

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