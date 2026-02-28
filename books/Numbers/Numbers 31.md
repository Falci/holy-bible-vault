---
type: chapter
book: Numbers 
book_id: 4 
chapter: 31
verses: 54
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
## Chapter 31
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

Avenge the children of Israel of the Midianites: afterward you shall be gathered to your people. ^2

[[people/Moses|Moses]] spoke to the people, saying, Arm you men from among you for the war, that they may go against Midian, to execute Yahweh's vengeance on Midian. ^3

Of every tribe one thousand, throughout all the tribes of [[people/Jacob|Israel]], shall you send to the war. ^4

So there were delivered, out of the thousands of [[people/Jacob|Israel]], a thousand of every tribe, twelve thousand armed for war. ^5

[[people/Moses|Moses]] sent them, one thousand of every tribe, to the war, them and [[people/Phinehas|Phinehas]] the son of [[people/Eleazar|Eleazar]] the priest, to the war, with the vessels of the sanctuary and the trumpets for the alarm in his hand. ^6

They warred against Midian, as Yahweh commanded [[people/Moses|Moses]]; and they killed every male. ^7

They killed the kings of Midian with the rest of their slain: [[people/Evi|Evi]], and [[people/Rekem|Rekem]], and [[people/Zur_2|Zur]], and [[people/Hur_2|Hur]], and [[people/Reba|Reba]], the five kings of Midian:  [[people/Balaam|Balaam]] also the son of [[people/Beor_2|Beor]] they killed with the sword. ^8

The children of [[people/Jacob|Israel]] took captive the women of Midian and their little ones; and all their livestock, and all their flocks, and all their goods, they took for a prey. ^9

All their cities in the places in which they lived, and all their encampments, they burnt with fire. ^10

They took all the spoil, and all the prey, both of man and of animal. ^11

They brought the captives, and the prey, and the spoil, to [[people/Moses|Moses]], and to [[people/Eleazar|Eleazar]] the priest, and to the congregation of the children of [[people/Jacob|Israel]], to the camp at the plains of Moab, which are by the Jordan at Jericho. ^12

[[people/Moses|Moses]], and [[people/Eleazar|Eleazar]] the priest, and all the princes of the congregation, went forth to meet them outside of the camp. ^13

[[people/Moses|Moses]] was angry with the officers of the army, the captains of thousands and the captains of hundreds, who came from the service of the war. ^14

[[people/Moses|Moses]] said to them, Have you saved all the women alive? ^15

Behold, these caused the children of [[people/Jacob|Israel]], through the counsel of [[people/Balaam|Balaam]], to commit trespass against Yahweh in the matter of Peor, and so the plague was among the congregation of Yahweh. ^16

Now therefore kill every male among the little ones, and kill every woman who has known man by lying with him. ^17

But all the girls, who have not known man by lying with him, keep alive for yourselves. ^18

Encamp you outside of the camp seven days:  whoever has killed any person, and whoever has touched any slain, purify yourselves on the third day and on the seventh day, you and your captives. ^19

As to every garment, and all that is made of skin, and all work of goats' [hair], and all things made of wood, you shall purify yourselves. ^20

[[people/Eleazar|Eleazar]] the priest said to the men of war who went to the battle, This is the statute of the law which Yahweh has commanded [[people/Moses|Moses]]: ^21

however the gold, and the silver, the brass, the iron, the tin, and the lead, ^22

everything that may abide the fire, you shall make to go through the fire, and it shall be clean; nevertheless it shall be purified with the water for impurity: and all that doesn't withstand the fire you shall make to go through the water. ^23

You shall wash your clothes on the seventh day, and you shall be clean; and afterward you shall come into the camp. ^24

Yahweh spoke to [[people/Moses|Moses]], saying, ^25

Take the sum of the prey that was taken, both of man and of animal, you, and [[people/Eleazar|Eleazar]] the priest, and the heads of the fathers' [houses] of the congregation; ^26

and divide the prey into two parts:  between the men skilled in war, who went out to battle, and all the congregation. ^27

Levy a tribute to Yahweh of the men of war who went out to battle: one soul of five hundred, [both] of the persons, and of the oxen, and of the donkeys, and of the flocks: ^28

take it of their half, and give it to [[people/Eleazar|Eleazar]] the priest, for Yahweh's wave offering. ^29

Of the children of [[people/Jacob|Israel]]'s half, you shall take one drawn out of every fifty, of the persons, of the oxen, of the donkeys, and of the flocks, [even] of all the livestock, and give them to the Levites, who keep the charge of the tent of Yahweh. ^30

[[people/Moses|Moses]] and [[people/Eleazar|Eleazar]] the priest did as Yahweh commanded Moses. ^31

Now the prey, over and above the booty which the men of war took, was six hundred seventy-five thousand sheep, ^32

and seventy-two thousand oxen, ^33

and sixty-one thousand donkeys, ^34

and thirty-two thousand persons in all, of the women who had not known man by lying with him. ^35

The half, which was the portion of those who went out to war, was in number three hundred thirty-seven thousand five hundred sheep: ^36

and Yahweh's tribute of the sheep was six hundred seventy-five. ^37

The oxen were thirty-six thousand; of which Yahweh's tribute was seventy-two. ^38

The donkeys were thirty thousand five hundred; of which Yahweh's tribute was sixty-one. ^39

The persons were sixteen thousand; of whom Yahweh's tribute was thirty-two persons. ^40

[[people/Moses|Moses]] gave the tribute, which was Yahweh's wave offering, to [[people/Eleazar|Eleazar]] the priest, as Yahweh commanded Moses. ^41

Of the children of [[people/Jacob|Israel]]'s half, which [[people/Moses|Moses]] divided off from the men who warred ^42

(now the congregation's half was three hundred thirty-seven thousand five hundred sheep, ^43

and thirty-six thousand oxen, ^44

and thirty thousand five hundred donkeys, ^45

and sixteen thousand persons), ^46

even of the children of [[people/Jacob|Israel]]'s half, [[people/Moses|Moses]] took one drawn out of every fifty, both of man and of animal, and gave them to the Levites, who kept the charge of the tent of Yahweh; as Yahweh commanded Moses. ^47

The officers who were over the thousands of the army, the captains of thousands, and the captains of hundreds, came near to [[people/Moses|Moses]]; ^48

and they said to [[people/Moses|Moses]], Your servants have taken the sum of the men of war who are under our charge, and there lacks not one man of us. ^49

We have brought Yahweh's offering, what every man has gotten, of jewels of gold, armlets, and bracelets, signet rings, earrings, and necklaces, to make atonement for our souls before Yahweh. ^50

[[people/Moses|Moses]] and [[people/Eleazar|Eleazar]] the priest took the gold of them, even all worked jewels. ^51

All the gold of the wave offering that they offered up to Yahweh, of the captains of thousands, and of the captains of hundreds, was sixteen thousand seven hundred fifty shekels. ^52

([For] the men of war had taken booty, every man for himself.) ^53

[[people/Moses|Moses]] and [[people/Eleazar|Eleazar]] the priest took the gold of the captains of thousands and of hundreds, and brought it into the tent of meeting, for a memorial for the children of [[people/Jacob|Israel]] before Yahweh. ^54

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