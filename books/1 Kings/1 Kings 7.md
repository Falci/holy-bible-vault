---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 7
verses: 51
---
# 1 Kings 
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
## Chapter 7
[[people/Solomon|Solomon]] was building his own house thirteen years, and he finished all his house. ^1

For he built the house of the forest of Lebanon; the length of it was one hundred cubits, and the breadth of it fifty cubits, and the height of it thirty cubits, on four rows of cedar pillars, with cedar beams on the pillars. ^2

It was covered with cedar above over the forty-five beams, that were on the pillars; fifteen in a row. ^3

There were beams in three rows, and window was over against window in three ranks. ^4

All the doors and posts were made square with beams: and window was over against window in three ranks. ^5

He made the porch of pillars; the length of it was fifty cubits, and the breadth of it thirty cubits; and a porch before them; and pillars and a threshold before them. ^6

He made the porch of the throne where he was to judge, even the porch of judgment:  and it was covered with cedar from floor to floor. ^7

His house where he was to dwell, the other court within the porch, was of the like work.  He made also a house for Pharaoh's daughter (whom [[people/Solomon|Solomon]] had taken as wife), like this porch. ^8

All these were of costly stones, even of hewn stone, according to measure, sawed with saws, inside and outside, even from the foundation to the coping, and so on the outside to the great court. ^9

The foundation was of costly stones, even great stones, stones of ten cubits, and stones of eight cubits. ^10

Above were costly stones, even hewn stone, according to measure, and cedar wood. ^11

The great court round about had three courses of hewn stone, and a course of cedar beams; like as the inner court of the house of Yahweh, and the porch of the house. ^12

King [[people/Solomon|Solomon]] sent and fetched [[people/Hiram_2|Hiram]] out of Tyre. ^13

He was the son of a widow of the tribe of Naphtali, and his father was a man of Tyre, a worker in brass; and he was filled with wisdom and understanding and skill, to work all works in brass. He came to king Solomon, and performed all his work. ^14

For he fashioned the two pillars of brass, eighteen cubits high apiece:  and a line of twelve cubits compassed either of them about. ^15

He made two capitals of molten brass, to set on the tops of the pillars:  the height of the one capital was five cubits, and the height of the other capital was five cubits. ^16

There were nets of checker work, and wreaths of chain work, for the capitals which were on the top of the pillars; seven for the one capital, and seven for the other capital. ^17

So he made the pillars; and there were two rows round about on the one network, to cover the capitals that were on the top of the pillars:  and so did he for the other capital. ^18

The capitals that were on the top of the pillars in the porch were of lily work, four cubits. ^19

There were capitals above also on the two pillars, close by the belly which was beside the network: and the pomegranates were two hundred, in rows round about on the other capital. ^20

He set up the pillars at the porch of the temple: and he set up the right pillar, and called the name of it Jachin; and he set up the left pillar, and called the name of it Boaz. ^21

On the top of the pillars was lily work:  so was the work of the pillars finished. ^22

He made the molten sea of ten cubits from brim to brim, round in compass, and the height of it was five cubits; and a line of thirty cubits compassed it round about. ^23

Under the brim of it round about there were buds which did compass it, for ten cubits, compassing the sea round about: the buds were in two rows, cast when it was cast. ^24

It stood on twelve oxen, three looking toward the north, and three looking toward the west, and three looking toward the south, and three looking toward the east; and the sea was set on them above, and all their hinder parts were inward. ^25

It was a handbreadth thick:  and the brim of it was worked like the brim of a cup, like the flower of a lily: it held two thousand baths. ^26

He made the ten bases of brass; four cubits was the length of one base, and four cubits the breadth of it, and three cubits the height of it. ^27

The work of the bases was on this manner:  they had panels; and there were panels between the ledges; ^28

and on the panels that were between the ledges were lions, oxen, and cherubim; and on the ledges there was a pedestal above; and beneath the lions and oxen were wreaths of hanging work. ^29

Every base had four bronze wheels, and axles of brass; and the four feet of it had supports:  beneath the basin were the supports molten, with wreaths at the side of each. ^30

The mouth of it within the capital and above was a cubit: and the mouth of it was round after the work of a pedestal, a cubit and a half; and also on the mouth of it were engravings, and their panels were foursquare, not round. ^31

The four wheels were underneath the panels; and the axles of the wheels were in the base:  and the height of a wheel was a cubit and half a cubit. ^32

The work of the wheels was like the work of a chariot wheel: their axles, and their rims, and their spokes, and their naves, were all molten. ^33

There were four supports at the four corners of each base: the supports of it were of the base itself. ^34

In the top of the base was there a round compass half a cubit high; and on the top of the base the stays of it and the panels of it were of the same. ^35

On the plates of the stays of it, and on the panels of it, he engraved cherubim, lions, and palm trees, according to the space of each, with wreaths round about. ^36

After this manner he made the ten bases:  all of them had one casting, one measure, and one form. ^37

He made ten basins of brass:  one basin contained forty baths; and every basin was four cubits; and on very one of the ten bases one basin. ^38

He set the bases, five on the right side of the house, and five on the left side of the house:  and he set the sea on the right side of the house eastward, toward the south. ^39

[[people/Hiram_2|Hiram]] made the basins, and the shovels, and the basins. So Hiram made an end of doing all the work that he worked for king Solomon in the house of Yahweh: ^40

the two pillars, and the two bowls of the capitals that were on the top of the pillars; and the two networks to cover the two bowls of the capitals that were on the top of the pillars; ^41

and the four hundred pomegranates for the two networks; two rows of pomegranates for each network, to cover the two bowls of the capitals that were on the pillars; ^42

and the ten bases, and the ten basins on the bases; ^43

and the one sea, and the twelve oxen under the sea; ^44

and the pots, and the shovels, and the basins: even all these vessels, which [[people/Hiram_2|Hiram]] made for king Solomon, in the house of Yahweh, were of burnished brass. ^45

In the plain of the Jordan did the king cast them, in the clay ground between Succoth and Zarethan. ^46

[[people/Solomon|Solomon]] left all the vessels [unweighed], because they were exceeding many:  the weight of the brass could not be found out. ^47

[[people/Solomon|Solomon]] made all the vessels that were in the house of Yahweh: the golden altar, and the table whereupon the show bread was, of gold; ^48

and the lampstands, five on the right side, and five on the left, before the oracle, of pure gold; and the flowers, and the lamps, and the tongs, of gold; ^49

and the cups, and the snuffers, and the basins, and the spoons, and the fire pans, of pure gold; and the hinges, both for the doors of the inner house, the most holy place, and for the doors of the house, [to wit], of the temple, of gold. ^50

Thus all the work that king [[people/Solomon|Solomon]] worked in the house of Yahweh was finished.  Solomon brought in the things which [[people/David|David]] his father had dedicated, [even] the silver, and the gold, and the vessels, and put them in the treasuries of the house of Yahweh. ^51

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