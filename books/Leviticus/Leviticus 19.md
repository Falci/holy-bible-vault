---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 19
verses: 37
---
# Leviticus 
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
## Chapter 19
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"Speak to all the congregation of the children of [[people/Jacob|Israel]], and tell them, 'You shall be holy; for I Yahweh your God am holy. ^2

"'Each one of you shall respect his mother and his father. You shall keep my Sabbaths.  I am Yahweh your God. ^3

"'Don't turn to idols, nor make molten gods for yourselves. I am Yahweh your God. ^4

"'When you offer a sacrifice of peace offerings to Yahweh, you shall offer it so that you may be accepted. ^5

It shall be eaten the same day you offer it, and on the next day: and if anything remains until the third day, it shall be burned with fire. ^6

If it is eaten at all on the third day, it is an abomination. It will not be accepted; ^7

but everyone who eats it shall bear his iniquity, because he has profaned the holy thing of Yahweh, and that soul shall be cut off from his people. ^8

"'When you reap the harvest of your land, you shall not wholly reap the corners of your field, neither shall you gather the gleanings of your harvest. ^9

You shall not glean your vineyard, neither shall you gather the fallen grapes of your vineyard; you shall leave them for the poor and for the foreigner.  I am Yahweh your God. ^10

"'You shall not steal; neither shall you deal falsely, nor lie to one another. ^11

"'You shall not swear by my name falsely, and profane the name of your [[people/YHVH|God]].  I am Yahweh. ^12

"'You shall not oppress your neighbor, nor rob him. The wages of a hired servant shall not remain with you all night until the morning. ^13

"'You shall not curse the deaf, nor put a stumbling block before the blind; but you shall fear your [[people/YHVH|God]]. I am Yahweh. ^14

"'You shall do no injustice in judgment:  you shall not be partial to the poor, nor show favoritism to the great; but in righteousness shall you judge your neighbor. ^15

"'You shall not go up and down as a slanderer among your people; neither shall you stand against the life{literally, "blood"} of your neighbor.  I am Yahweh. ^16

"'You shall not hate your brother in your heart. You shall surely rebuke your neighbor, and not bear sin because of him. ^17

"'You shall not take vengeance, nor bear any grudge against the children of your people; but you shall love your neighbor as yourself.  I am Yahweh. ^18

"'You shall keep my statutes.  "'You shall not crossbreed different kinds of animals.  "'you shall not sow your field with two kinds of seed; "'neither shall there come upon on you a garment made of two kinds of material. ^19

"'If a man lies carnally with a woman who is a slave girl, pledged to be married to another man, and not ransomed, or given her freedom; they shall be punished.  They shall not be put to death, because she was not free. ^20

He shall bring his trespass offering to Yahweh, to the door of the Tent of Meeting, even a ram for a trespass offering. ^21

The priest shall make atonement for him with the ram of the trespass offering before Yahweh for his sin which he has committed: and the sin which he has committed shall be forgiven him. ^22

"'When you come into the land, and have planted all kinds of trees for food, then you shall count their fruit as forbidden.{literally, "uncircumcised"} Three years shall they be forbidden to you. It shall not be eaten. ^23

But in the fourth year all its fruit shall be holy, for giving praise to Yahweh. ^24

In the fifth year you shall eat its fruit, that it may yield its increase to you.  I am Yahweh your God. ^25

"'You shall not eat any meat with the blood still in it; neither shall you use enchantments, nor practice sorcery. ^26

"'You shall not cut the hair on the sides of your heads, neither shall you clip off the edge of your beard. ^27

"'You shall not make any cuttings in your flesh for the dead, nor tattoo any marks on you.  I am Yahweh. ^28

"'Don't profane your daughter, to make her a prostitute; lest the land fall to prostitution, and the land become full of wickedness. ^29

"'You shall keep my Sabbaths, and reverence my sanctuary; I am Yahweh. ^30

"'Don't turn to those who are mediums, nor to the wizards. Don't seek them out, to be defiled by them.  I am Yahweh your God. ^31

"'You shall rise up before the gray head, and honor the face of an old man, and you shall fear your [[people/YHVH|God]]. I am Yahweh. ^32

"'If a stranger lives as a foreigner with you in your land, you shall not do him wrong. ^33

The stranger who lives as a foreigner with you shall be to you as the native-born among you, and you shall love him as yourself; for you lived as foreigners in the land of Egypt. I am Yahweh your God. ^34

"'You shall do no unrighteousness in judgment, in measures of length, of weight, or of quantity. ^35

Just balances, just weights, a just ephah, and a just hin, shall you have.  I am Yahweh your God, who brought you out of the land of Egypt. ^36

You shall observe all my statutes, and all my ordinances, and do them.  I am Yahweh.'" ^37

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