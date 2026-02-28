---
type: chapter
book: Numbers 
book_id: 4 
chapter: 10
verses: 36
---
# Numbers 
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
## Chapter 10
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

Make you two trumpets of silver; of beaten work shall you make them: and you shall use them for the calling of the congregation, and for the journeying of the camps. ^2

When they shall blow them, all the congregation shall gather themselves to you at the door of the tent of meeting. ^3

If they blow but one, then the princes, the heads of the thousands of Israel, shall gather themselves to you. ^4

When you blow an alarm, the camps that lie on the east side shall take their journey. ^5

When you blow an alarm the second time, the camps that lie on the south side shall take their journey:  they shall blow an alarm for their journeys. ^6

But when the assembly is to be gathered together, you shall blow, but you shall not sound an alarm. ^7

The sons of [[people/Aaron|Aaron]], the priests, shall blow the trumpets; and they shall be to you for a statute forever throughout your generations. ^8

When you go to war in your land against the adversary who oppresses you, then you shall sound an alarm with the trumpets; and you shall be remembered before Yahweh your God, and you shall be saved from your enemies. ^9

Also in the day of your gladness, and in your set feasts, and in the beginnings of your months, you shall blow the trumpets over your burnt offerings, and over the sacrifices of your peace offerings; and they shall be to you for a memorial before your [[people/YHVH|God]]:  I am Yahweh your God. ^10

It happened in the second year, in the second month, on the twentieth day of the month, that the cloud was taken up from over the tent of the testimony. ^11

The children of [[people/Jacob|Israel]] set forward according to their journeys out of the wilderness of Sinai; and the cloud abode in the wilderness of Paran. ^12

They first took their journey according to the commandment of Yahweh by [[people/Moses|Moses]]. ^13

In the first [place] the standard of the camp of the children of [[people/Judah|Judah]] set forward according to their armies: and over his army was [[people/Nahshon|Nahshon]] the son of [[people/Amminadab|Amminadab]]. ^14

Over the army of the tribe of the children of [[people/Issachar|Issachar]] was [[people/Nethanel|Nethanel]] the son of [[people/Zuar|Zuar]]. ^15

Over the army of the tribe of the children of [[people/Zebulun|Zebulun]] was [[people/Eliab|Eliab]] the son of [[people/Helon|Helon]]. ^16

The tent was taken down; and the sons of [[people/Gershon|Gershon]] and the sons of [[people/Merari|Merari]], who bore the tent, set forward. ^17

The standard of the camp of [[people/Reuben|Reuben]] set forward according to their armies:  and over his army was [[people/Elizur|Elizur]] the son of [[people/Shedeur|Shedeur]]. ^18

Over the army of the tribe of the children of [[people/Simeon|Simeon]] was [[people/Shelumiel|Shelumiel]] the son of [[people/Zurishaddai|Zurishaddai]]. ^19

Over the army of the tribe of the children of [[people/Gad|Gad]] was [[people/Eliasaph|Eliasaph]] the son of [[people/Deuel|Deuel]]. ^20

The Kohathites set forward, bearing the sanctuary: and [the others] did set up the tent against their coming. ^21

The standard of the camp of the children of [[people/Ephraim|Ephraim]] set forward according to their armies:  and over his army was [[people/Elishama|Elishama]] the son of [[people/Ammihud|Ammihud]]. ^22

Over the army of the tribe of the children of [[people/Manasseh|Manasseh]] was [[people/Gamaliel|Gamaliel]] the son of [[people/Pedahzur|Pedahzur]]. ^23

Over the army of the tribe of the children of [[people/Benjamin|Benjamin]] was [[people/Abidan|Abidan]] the son of [[people/Gideoni|Gideoni]]. ^24

The standard of the camp of the children of [[people/Dan|Dan]], which was the rearward of all the camps, set forward according to their armies: and over his army was [[people/Ahiezer|Ahiezer]] the son of [[people/Ammishaddai|Ammishaddai]]. ^25

Over the army of the tribe of the children of [[people/Asher|Asher]] was [[people/Pagiel|Pagiel]] the son of [[people/Ochran|Ochran]]. ^26

Over the army of the tribe of the children of [[people/Naphtali|Naphtali]] was [[people/Ahira|Ahira]] the son of [[people/Enan|Enan]]. ^27

Thus were the travels of the children of Israel according to their armies; and they set forward. ^28

[[people/Moses|Moses]] said to [[people/Hobab|Hobab]], the son of [[people/Reuel_2|Reuel]] the Midianite, Moses' father-in-law, We are journeying to the place of which Yahweh said, I will give it to you:  come you with us, and we will do you good; for Yahweh has spoken good concerning Israel. ^29

He said to him, I will not go; but I will depart to my own land, and to my relatives. ^30

He said, Don't leave us, please; because you know how we are to encamp in the wilderness, and you shall be to us instead of eyes. ^31

It shall be, if you go with us, yes, it shall be, that whatever good Yahweh shall do to us, the same will we do to you. ^32

They set forward from the Mount of Yahweh three days' journey; and the ark of the covenant of Yahweh went before them three days' journey, to seek out a resting place for them. ^33

The cloud of Yahweh was over them by day, when they set forward from the camp. ^34

It happened, when the ark set forward, that [[people/Moses|Moses]] said, Rise up, Yahweh, and let your enemies be scattered; and let those who hate you flee before you. ^35

When it rested, he said, Return, Yahweh, to the ten thousands of the thousands of Israel. ^36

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