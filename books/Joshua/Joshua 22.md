---
type: chapter
book: Joshua 
book_id: 6 
chapter: 22
verses: 34
---
# Joshua 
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
## Chapter 22
Then [[people/Joshua|Joshua]] called the Reubenites, and the Gadites, and the half-tribe of [[people/Manasseh|Manasseh]], ^1

and said to them, You have kept all that [[people/Moses|Moses]] the servant of Yahweh commanded you, and have listened to my voice in all that I commanded you: ^2

you have not left your brothers these many days to this day, but have kept the charge of the commandment of Yahweh your God. ^3

Now Yahweh your God has given rest to your brothers, as he spoke to them:  therefore now turn you, and get you to your tents, to the land of your possession, which [[people/Moses|Moses]] the servant of Yahweh gave you beyond the Jordan. ^4

Only take diligent heed to do the commandment and the law which [[people/Moses|Moses]] the servant of Yahweh commanded you, to love Yahweh your God, and to walk in all his ways, and to keep his commandments, and to cleave to him, and to serve him with all your heart and with all your soul. ^5

So [[people/Joshua|Joshua]] blessed them, and sent them away; and they went to their tents. ^6

Now to the one half-tribe of [[people/Manasseh|Manasseh]] [[people/Moses|Moses]] had given [inheritance] in Bashan; but to the other half gave [[people/Joshua|Joshua]] among their brothers beyond the Jordan westward; moreover when Joshua sent them away to their tents, he blessed them, ^7

and spoke to them, saying, Return with much wealth to your tents, and with very much livestock, with silver, and with gold, and with brass, and with iron, and with very much clothing: divide the spoil of your enemies with your brothers. ^8

The children of [[people/Reuben|Reuben]] and the children of [[people/Gad|Gad]] and the half-tribe of [[people/Manasseh|Manasseh]] returned, and departed from the children of [[people/Jacob|Israel]] out of Shiloh, which is in the land of Canaan, to go to the land of Gilead, to the land of their possession, which they owned, according to the commandment of Yahweh by [[people/Moses|Moses]]. ^9

When they came to the region about the Jordan, that is in the land of Canaan, the children of [[people/Reuben|Reuben]] and the children of [[people/Gad|Gad]] and the half-tribe of [[people/Manasseh|Manasseh]] built there an altar by the Jordan, a great altar to look on. ^10

The children of [[people/Jacob|Israel]] heard say, Behold, the children of [[people/Reuben|Reuben]] and the children of [[people/Gad|Gad]] and the half-tribe of [[people/Manasseh|Manasseh]] have built an altar in the forefront of the land of Canaan, in the region about the Jordan, on the side that pertains to the children of Israel. ^11

When the children of [[people/Jacob|Israel]] heard of it, the whole congregation of the children of Israel gathered themselves together at Shiloh, to go up against them to war. ^12

The children of [[people/Jacob|Israel]] sent to the children of [[people/Reuben|Reuben]], and to the children of [[people/Gad|Gad]], and to the half-tribe of [[people/Manasseh|Manasseh]], into the land of Gilead, [[people/Phinehas|Phinehas]] the son of [[people/Eleazar|Eleazar]] the priest, ^13

and with him ten princes, one prince of a fathers' house for each of the tribes of Israel; and they were everyone of them head of their fathers' houses among the thousands of Israel. ^14

They came to the children of [[people/Reuben|Reuben]], and to the children of [[people/Gad|Gad]], and to the half-tribe of [[people/Manasseh|Manasseh]], to the land of Gilead, and they spoke with them, saying, ^15

Thus says the whole congregation of Yahweh, What trespass is this that you have committed against the [[people/YHVH|God of Israel]], to turn away this day from following Yahweh, in that you have built you an altar, to rebel this day against Yahweh? ^16

Is the iniquity of Peor too little for us, from which we have not cleansed ourselves to this day, although there came a plague on the congregation of Yahweh, ^17

that you must turn away this day from following Yahweh? and it will be, seeing you rebel today against Yahweh, that tomorrow he will be angry with the whole congregation of [[people/Jacob|Israel]]. ^18

However, if the land of your possession be unclean, then pass over to the land of the possession of Yahweh, in which Yahweh's tent dwells, and take possession among us: but don't rebel against Yahweh, nor rebel against us, in building you an altar besides the altar of Yahweh our God. ^19

Didn't [[people/Achan|Achan]] the son of [[people/Zerah_3|Zerah]] commit a trespass in the devoted thing, and wrath fell on all the congregation of [[people/Jacob|Israel]]? and that man didn't perish alone in his iniquity. ^20

Then the children of [[people/Reuben|Reuben]] and the children of [[people/Gad|Gad]] and the half-tribe of [[people/Manasseh|Manasseh]] answered, and spoke to the heads of the thousands of [[people/Jacob|Israel]], ^21

The [[people/YHVH|Mighty One]], [[people/YHVH|God]], Yahweh, the Mighty One, God, Yahweh, he knows; and Israel he shall know:  if it be in rebellion, or if in trespass against Yahweh (don't save us this day), ^22

that we have built us an altar to turn away from following Yahweh; or if to offer thereon burnt offering or meal offering, or if to offer sacrifices of peace offerings thereon, let Yahweh himself require it; ^23

and if we have not [rather] out of carefulness done this, [and] of purpose, saying, In time to come your children might speak to our children, saying, What have you to do with Yahweh, the God of Israel? ^24

for Yahweh has made the Jordan a border between us and you, you children of [[people/Reuben|Reuben]] and children of [[people/Gad|Gad]]; you have no portion in Yahweh:  so might your children make our children cease from fearing Yahweh. ^25

Therefore we said, Let us now prepare to build us an altar, not for burnt offering, nor for sacrifice: ^26

but it shall be a witness between us and you, and between our generations after us, that we may do the service of Yahweh before him with our burnt offerings, and with our sacrifices, and with our peace offerings; that your children may not tell our children in time to come, You have no portion in Yahweh. ^27

Therefore said we, It shall be, when they so tell us or to our generations in time to come, that we shall say, Behold the pattern of the altar of Yahweh, which our fathers made, not for burnt offering, nor for sacrifice; but it is a witness between us and you. ^28

Far be it from us that we should rebel against Yahweh, and turn away this day from following Yahweh, to build an altar for burnt offering, for meal offering, or for sacrifice, besides the altar of Yahweh our God that is before his tent. ^29

When [[people/Phinehas|Phinehas]] the priest, and the princes of the congregation, even the heads of the thousands of [[people/Jacob|Israel]] that were with him, heard the words that the children of [[people/Reuben|Reuben]] and the children of [[people/Gad|Gad]] and the children of [[people/Manasseh|Manasseh]] spoke, it pleased them well. ^30

[[people/Phinehas|Phinehas]] the son of [[people/Eleazar|Eleazar]] the priest said to the children of [[people/Reuben|Reuben]], and to the children of [[people/Gad|Gad]], and to the children of [[people/Manasseh|Manasseh]], This day we know that Yahweh is in the midst of us, because you have not committed this trespass against Yahweh: now have you delivered the children of [[people/Jacob|Israel]] out of the hand of Yahweh. ^31

[[people/Phinehas|Phinehas]] the son of [[people/Eleazar|Eleazar]] the priest, and the princes, returned from the children of [[people/Reuben|Reuben]], and from the children of [[people/Gad|Gad]], out of the land of Gilead, to the land of Canaan, to the children of [[people/Jacob|Israel]], and brought them word again. ^32

The thing pleased the children of [[people/Jacob|Israel]]; and the children of Israel blessed [[people/YHVH|God]], and spoke no more of going up against them to war, to destroy the land in which the children of [[people/Reuben|Reuben]] and the children of [[people/Gad|Gad]] lived. ^33

The children of [[people/Reuben|Reuben]] and the children of [[people/Gad|Gad]] called the altar [Ed]: For, [said they], it is a witness between us that Yahweh is [[people/YHVH|God]]. ^34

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