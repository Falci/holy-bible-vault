---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 23
verses: 39
---
# 2 Samuel 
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
## Chapter 23
Now these are the last words of [[people/David|David]].  David the son of [[people/Jesse|Jesse]] says, the man who was raised on high says, the anointed of the [[people/YHVH|God of Jacob]], the sweet psalmist of Israel: ^1

The Spirit of Yahweh spoke by me.  His word was on my tongue. ^2

The [[people/YHVH|God]] of Israel said, the [[people/YHVH|Rock of Israel]] spoke to me, one who rules over men righteously, who rules in the fear of God, ^3

[He shall be] as the light of the morning, when the sun rises, a morning without clouds, [When] the tender grass [springs] out of the earth, Through clear shining after rain. ^4

Most certainly my house is not so with [[people/YHVH|God]], yet he has made with me an everlasting covenant, ordered in all things, and sure, for it is all my salvation, and all [my] desire, although he doesn't make it grow. ^5

But all of the ungodly shall be as thorns to be thrust away, because they can't be taken with the hand, ^6

But the man who touches them must be armed with iron and the staff of a spear.  They shall be utterly burned with fire in [their] place. ^7

These are the names of the mighty men whom [[people/David|David]] had: Josheb Basshebeth a Tahchemonite, chief of the captains; the same was [[people/Josheb-basshebeth|Adino the Eznite]], against eight hundred slain at one time. ^8

After him was [[people/Eleazar_3|Eleazar]] the son of Dodai the son of an Ahohite, one of the three mighty men with [[people/David|David]], when they defied the Philistines who were there gathered together to battle, and the men of Israel were gone away. ^9

He arose, and struck the Philistines until his hand was weary, and his hand froze to the sword; and Yahweh worked a great victory that day; and the people returned after him only to take spoil. ^10

After him was [[people/Shammah_3|Shammah]] the son of [[people/Agee|Agee]] a Hararite. The Philistines were gathered together into a troop, where was a plot of ground full of lentils; and the people fled from the Philistines. ^11

But he stood in the midst of the plot, and defended it, and killed the Philistines; and Yahweh worked a great victory. ^12

Three of the thirty chief men went down, and came to [[people/David|David]] in the harvest time to the cave of Adullam; and the troop of the Philistines was encamped in the valley of Rephaim. ^13

[[people/David|David]] was then in the stronghold; and the garrison of the Philistines was then in Bethlehem. ^14

[[people/David|David]] longed, and said, Oh that one would give me water to drink of the well of Bethlehem, which is by the gate! ^15

The three mighty men broke through the army of the Philistines, and drew water out of the well of Bethlehem, that was by the gate, and took it, and brought it to [[people/David|David]]: but he would not drink of it, but poured it out to Yahweh. ^16

He said, Be it far from me, Yahweh, that I should do this: [shall I drink] the blood of the men who went in jeopardy of their lives? therefore he would not drink it. These things did the three mighty men. ^17

[[people/Abishai|Abishai]], the brother of [[people/Joab|Joab]], the son of [[people/Zeruiah|Zeruiah]], was chief of the three.  He lifted up his spear against three hundred and killed them, and had a name among the three. ^18

Wasn't he most honorable of the three? therefore he was made their captain:  however he didn't attain to the [first] three. ^19

[[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]], the son of a valiant man of Kabzeel, who had done mighty deeds, he killed the two [sons of] [[people/Ariel|Ariel]] of Moab:  he went down also and killed a lion in the midst of a pit in time of snow. ^20

He killed an Egyptian, a goodly man:  and the Egyptian had a spear in his hand; but he went down to him with a staff, and plucked the spear out of the Egyptian's hand, and killed him with his own spear. ^21

These things did [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]], and had a name among the three mighty men. ^22

He was more honorable than the thirty, but he didn't attain to the [first] three.  [[people/David|David]] set him over his guard. ^23

[[people/Asahel|Asahel]] the brother of [[people/Joab|Joab]] was one of the thirty; [[people/Elhanan|Elhanan]] the son of [[people/Jaare-oregim|Dodo]] of Bethlehem, ^24

[[people/Shammah_4|Shammah]] the Harodite, [[people/Elika|Elika]] the Harodite, ^25

[[people/Helez|Helez]] the Paltite, [[people/Ira_2|Ira]] the son of [[people/Ikkesh|Ikkesh]] the Tekoite, ^26

[[people/Abiezer|Abiezer]] the Anathothite, [[people/Sibbecai|Mebunnai]] the Hushathite, ^27

[[people/Zalmon|Zalmon]] the Ahohite, [[people/Maharai|Maharai]] the Netophathite, ^28

[[people/Heleb|Heleb]] the son of [[people/Baanah_2|Baanah]] the Netophathite, [[people/Ittai|Ittai]] the son of [[people/Ribai|Ribai]] of Gibeah of the children of [[people/Benjamin|Benjamin]], ^29

[[people/Benaiah_2|Benaiah]] a Pirathonite, [[people/Hiddai|Hiddai]] of the brooks of Gaash. ^30

Abialbon the Arbathite, [[people/Azmaveth|Azmaveth]] the Barhumite, ^31

[[people/Eliahba|Eliahba]] the Shaalbonite, the sons of [[people/Jashen|Jashen]], [[people/Jonathan_5|Jonathan]], ^32

[[people/Shammah_5|Shammah]] the Hararite, [[people/Ahiam|Ahiam]] the son of [[people/Sharar|Sharar]] the Ararite, ^33

[[people/Eliphelet_2|Eliphelet]] the son of [[people/Ahasbai|Ahasbai]], the son of the Maacathite, [[people/Eliam_2|Eliam]] the son of [[people/Ahithophel|Ahithophel]] the Gilonite, ^34

[[people/Hezro|Hezro]] the Carmelite, [[people/Paarai|Paarai]] the Arbite, ^35

[[people/Igal_2|Igal]] the son of [[people/Nathan_3|Nathan]] of Zobah, [[people/Bani|Bani]] the Gadite, ^36

[[people/Zelek|Zelek]] the Ammonite, [[people/Naharai|Naharai]] the Beerothite, armor bearers to [[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]], ^37

[[people/Ira_3|Ira]] the Ithrite, [[people/Gareb|Gareb]] the Ithrite, ^38

[[people/Uriah|Uriah]] the Hittite:  thirty-seven in all. ^39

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