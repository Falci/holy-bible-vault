---
type: chapter
book: Numbers 
book_id: 4 
chapter: 16
verses: 50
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
## Chapter 16
Now [[people/Korah_3|Korah]], the son of [[people/Izhar|Izhar]], the son of [[people/Kohath|Kohath]], the son of [[people/Levi|Levi]], with [[people/Dathan|Dathan]] and [[people/Abiram|Abiram]], the sons of [[people/Eliab_2|Eliab]], and [[people/On|On]], the son of [[people/Peleth|Peleth]], sons of [[people/Reuben|Reuben]], took [men]: ^1

and they rose up before [[people/Moses|Moses]], with certain of the children of [[people/Jacob|Israel]], two hundred fifty princes of the congregation, called to the assembly, men of renown; ^2

and they assembled themselves together against [[people/Moses|Moses]] and against [[people/Aaron|Aaron]], and said to them, You take too much on you, seeing all the congregation are holy, everyone of them, and Yahweh is among them:  why then lift yourselves up above the assembly of Yahweh? ^3

When [[people/Moses|Moses]] heard it, he fell on his face: ^4

and he spoke to [[people/Korah_3|Korah]] and to all his company, saying, In the morning Yahweh will show who are his, and who is holy, and will cause him to come near to him:  even him whom he shall choose he will cause to come near to him. ^5

This do:  take you censers, [[people/Korah_3|Korah]], and all his company; ^6

and put fire in them, and put incense on them before Yahweh tomorrow: and it shall be that the man whom Yahweh does choose, he [shall be] holy:  you take too much on you, you sons of [[people/Levi|Levi]]. ^7

[[people/Moses|Moses]] said to [[people/Korah_3|Korah]], Hear now, you sons of [[people/Levi|Levi]]: ^8

[seems it but] a small thing to you, that the God of Israel has separated you from the congregation of Israel, to bring you near to himself, to do the service of the tent of Yahweh, and to stand before the congregation to minister to them; ^9

and that he has brought you near, and all your brothers the sons of [[people/Levi|Levi]] with you? and seek you the priesthood also? ^10

Therefore you and all your company are gathered together against Yahweh:  and [[people/Aaron|Aaron]], what is he who you murmur against him? ^11

[[people/Moses|Moses]] sent to call [[people/Dathan|Dathan]] and [[people/Abiram|Abiram]], the sons of [[people/Eliab_2|Eliab]]; and they said, We won't come up: ^12

is it a small thing that you have brought us up out of a land flowing with milk and honey, to kill us in the wilderness, but you must needs make yourself also a prince over us? ^13

Moreover you haven't brought us into a land flowing with milk and honey, nor given us inheritance of fields and vineyards: will you put out the eyes of these men? we won't come up. ^14

[[people/Moses|Moses]] was very angry, and said to Yahweh, "Don't respect their offering:  I have not taken one donkey from them, neither have I hurt one of them." ^15

[[people/Moses|Moses]] said to [[people/Korah_3|Korah]], You and all your company go before Yahweh, you, and they, and [[people/Aaron|Aaron]], tomorrow: ^16

and take every man his censer, and put incense on them, and bring you before Yahweh every man his censer, two hundred fifty censers; you also, and [[people/Aaron|Aaron]], each his censer. ^17

They took every man his censer, and put fire in them, and laid incense thereon, and stood at the door of the tent of meeting with [[people/Moses|Moses]] and [[people/Aaron|Aaron]]. ^18

[[people/Korah_3|Korah]] assembled all the congregation against them to the door of the tent of meeting:  and the glory of Yahweh appeared to all the congregation. ^19

Yahweh spoke to [[people/Moses|Moses]] and to [[people/Aaron|Aaron]], saying, ^20

Separate yourselves from among this congregation, that I may consume them in a moment. ^21

They fell on their faces, and said, [[people/YHVH|God]], the [[people/YHVH|God]] of the spirits of all flesh, shall one man sin, and will you be angry with all the congregation? ^22

Yahweh spoke to [[people/Moses|Moses]], saying, ^23

Speak to the congregation, saying, Get away from around the tent of [[people/Korah_3|Korah]], [[people/Dathan|Dathan]], and [[people/Abiram|Abiram]]. ^24

[[people/Moses|Moses]] rose up and went to [[people/Dathan|Dathan]] and [[people/Abiram|Abiram]]; and the elders of Israel followed him. ^25

He spoke to the congregation, saying, Depart, I pray you, from the tents of these wicked men, and touch nothing of theirs, lest you be consumed in all their sins. ^26

So they got them up from the tent of [[people/Korah_3|Korah]], [[people/Dathan|Dathan]], and [[people/Abiram|Abiram]], on every side:  and Dathan and Abiram came out, and stood at the door of their tents, and their wives, and their sons, and their little ones. ^27

[[people/Moses|Moses]] said, Hereby you shall know that Yahweh has sent me to do all these works; for [I have] not [done them] of my own mind. ^28

If these men die the common death of all men, or if they be visited after the visitation of all men; then Yahweh hasn't sent me. ^29

But if Yahweh make a new thing, and the ground open its mouth, and swallow them up, with all that appertain to them, and they go down alive into Sheol; then you shall understand that these men have despised Yahweh. ^30

It happened, as he made an end of speaking all these words, that the ground split apart that was under them; ^31

and the earth opened its mouth, and swallowed them up, and their households, and all the men who appertained to [[people/Korah_3|Korah]], and all their goods. ^32

So they, and all that appertained to them, went down alive into Sheol:  and the earth closed on them, and they perished from among the assembly. ^33

All Israel that were round about them fled at the cry of them; for they said, Lest the earth swallow us up. ^34

Fire came forth from Yahweh, and devoured the two hundred fifty men who offered the incense. ^35

Yahweh spoke to [[people/Moses|Moses]], saying, ^36

Speak to [[people/Eleazar|Eleazar]] the son of [[people/Aaron|Aaron]] the priest, that he take up the censers out of the burning, and scatter you the fire yonder; for they are holy, ^37

even the censers of these sinners against their own lives; and let them be made beaten plates for a covering of the altar: for they offered them before Yahweh; therefore they are holy; and they shall be a sign to the children of [[people/Jacob|Israel]]. ^38

[[people/Eleazar|Eleazar]] the priest took the bronze censers, which those who were burnt had offered; and they beat them out for a covering of the altar, ^39

to be a memorial to the children of [[people/Jacob|Israel]], to the end that no stranger, who isn't of the seed of [[people/Aaron|Aaron]], comes near to burn incense before Yahweh; that he not be as [[people/Korah_3|Korah]], and as his company: as Yahweh spoke to him by [[people/Moses|Moses]]. ^40

But on the next day all the congregation of the children of [[people/Jacob|Israel]] murmured against [[people/Moses|Moses]] and against [[people/Aaron|Aaron]], saying, You have killed the people of Yahweh. ^41

It happened, when the congregation was assembled against [[people/Moses|Moses]] and against [[people/Aaron|Aaron]], that they looked toward the tent of meeting: and behold, the cloud covered it, and the glory of Yahweh appeared. ^42

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] came to the front of the tent of meeting. ^43

Yahweh spoke to [[people/Moses|Moses]], saying, ^44

Get away from among this congregation, that I may consume them in a moment.  They fell on their faces. ^45

[[people/Moses|Moses]] said to [[people/Aaron|Aaron]], Take your censer, and put fire therein from off the altar, and lay incense thereon, and carry it quickly to the congregation, and make atonement for them: for there is wrath gone out from Yahweh; the plague is begun. ^46

[[people/Aaron|Aaron]] took as [[people/Moses|Moses]] spoke, and ran into the midst of the assembly; and behold, the plague was begun among the people: and he put on the incense, and made atonement for the people. ^47

He stood between the dead and the living; and the plague was stayed. ^48

Now those who died by the plague were fourteen thousand and seven hundred, besides those who died about the matter of [[people/Korah_3|Korah]]. ^49

[[people/Aaron|Aaron]] returned to [[people/Moses|Moses]] to the door of the tent of meeting: and the plague was stayed. ^50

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