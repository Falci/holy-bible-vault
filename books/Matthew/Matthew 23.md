---
type: chapter
book: Matthew 
book_id: 40 
chapter: 23
verses: 39
---
# Matthew 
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
Then [[people/YHVH|Jesus]] spoke to the multitudes and to his disciples, ^1

saying, "The scribes and the Pharisees sat on [[people/Moses|Moses]]' seat. ^2

All things therefore whatever they tell you to observe, observe and do, but don't do their works; for they say, and don't do. ^3

For they bind heavy burdens that are grievous to be borne, and lay them on men's shoulders; but they themselves will not lift a finger to help them. ^4

But all their works they do to be seen by men. They make their phylacteries{phylacteries (tefillin in Hebrew) are small leather pouches that some Jewish men wear on their forehead and arm in prayer.  They are used to carry a small scroll with some Scripture in it.  See Deuteronomy 6:8.} broad, enlarge the fringes{or, tassels} of their garments, ^5

and love the place of honor at feasts, the best seats in the synagogues, ^6

the salutations in the marketplaces, and to be called 'Rabbi, Rabbi' by men. ^7

But don't you be called 'Rabbi,' for one is your teacher, the Christ, and all of you are brothers. ^8

Call no man on the earth your father, for one is your [[people/YHVH_2|Father]], he who is in heaven. ^9

Neither be called masters, for one is your master, the [[people/YHVH|Christ]]. ^10

But he who is greatest among you will be your servant. ^11

Whoever exalts himself will be humbled, and whoever humbles himself will be exalted. ^12

"Woe to you, scribes and Pharisees, hypocrites!  For you devour widows' houses, and as a pretense you make long prayers. Therefore you will receive greater condemnation. ^13

"But woe to you, scribes and Pharisees, hypocrites! Because you shut up the Kingdom of Heaven against men; for you don't enter in yourselves, neither do you allow those who are entering in to enter.{Some Greek manuscripts reverse the order of verses 13 and 14, and some omit verse 13, numbering verse 14 as 13.} ^14

Woe to you, scribes and Pharisees, hypocrites!  For you travel around by sea and land to make one proselyte; and when he becomes one, you make him twice as much of a son of Gehenna{or, Hell} as yourselves. ^15

"Woe to you, you blind guides, who say, 'Whoever swears by the temple, it is nothing; but whoever swears by the gold of the temple, he is obligated.' ^16

You blind fools!  For which is greater, the gold, or the temple that sanctifies the gold? ^17

'Whoever swears by the altar, it is nothing; but whoever swears by the gift that is on it, he is obligated?' ^18

You blind fools!  For which is greater, the gift, or the altar that sanctifies the gift? ^19

He therefore who swears by the altar, swears by it, and by everything on it. ^20

He who swears by the temple, swears by it, and by him who was living in it. ^21

He who swears by heaven, swears by the throne of [[people/YHVH|God]], and by him who sits on it. ^22

"Woe to you, scribes and Pharisees, hypocrites!  For you tithe mint, dill, and cumin,{ cumin is an aromatic seed from Cuminum cyminum, resembling caraway in flavor and appearance. It is used as a spice.} and have left undone the weightier matters of the law:  justice, mercy, and faith. But you ought to have done these, and not to have left the other undone. ^23

You blind guides, who strain out a gnat, and swallow a camel! ^24

"Woe to you, scribes and Pharisees, hypocrites!  For you clean the outside of the cup and of the platter, but within they are full of extortion and unrighteousness.{TR reads "self-indulgence" instead of "unrighteousness"} ^25

You blind Pharisee, first clean the inside of the cup and of the platter, that the outside of it may become clean also. ^26

"Woe to you, scribes and Pharisees, hypocrites!  For you are like whitened tombs, which outwardly appear beautiful, but inwardly are full of dead men's bones, and of all uncleanness. ^27

Even so you also outwardly appear righteous to men, but inwardly you are full of hypocrisy and iniquity. ^28

"Woe to you, scribes and Pharisees, hypocrites!  For you build the tombs of the prophets, and decorate the tombs of the righteous, ^29

and say, 'If we had lived in the days of our fathers, we wouldn't have been partakers with them in the blood of the prophets.' ^30

Therefore you testify to yourselves that you are children of those who killed the prophets. ^31

Fill up, then, the measure of your fathers. ^32

You serpents, you offspring of vipers, how will you escape the judgment of Gehenna{or, Hell}? ^33

Therefore, behold, I send to you prophets, wise men, and scribes. Some of them you will kill and crucify; and some of them you will scourge in your synagogues, and persecute from city to city; ^34

that on you may come all the righteous blood shed on the earth, from the blood of righteous [[people/Abel|Abel]] to the blood of Zachariah son of Barachiah, whom you killed between the sanctuary and the altar. ^35

Most certainly I tell you, all these things will come upon this generation. ^36

"Jerusalem, Jerusalem, who kills the prophets, and stones those who are sent to her!  How often I would have gathered your children together, even as a hen gathers her chicks under her wings, and you would not! ^37

Behold, your house is left to you desolate. ^38

For I tell you, you will not see me from now on, until you say, 'Blessed is he who comes in the name of the Lord!'"{Psalm 118:26} ^39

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