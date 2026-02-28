---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 32
verses: 33
---
# 2 Chronicles 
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
## Chapter 32
After these things, and this faithfulness, [[people/Sennacherib|Sennacherib]] king of Assyria came, and entered into Judah, and encamped against the fortified cities, and thought to win them for himself. ^1

When [[people/Hezekiah|Hezekiah]] saw that [[people/Sennacherib|Sennacherib]] was come, and that he was purposed to fight against Jerusalem, ^2

he took counsel with his princes and his mighty men to stop the waters of the springs which were outside of the city; and they helped him. ^3

So there was gathered much people together, and they stopped all the springs, and the brook that flowed through the midst of the land, saying, Why should the kings of Assyria come, and find much water? ^4

He took courage, and built up all the wall that was broken down, and raised [it] up to the towers, and the other wall outside, and strengthened Millo [in] the city of [[people/David|David]], and made weapons and shields in abundance. ^5

He set captains of war over the people, and gathered them together to him in the broad place at the gate of the city, and spoke comfortably to them, saying, ^6

Be strong and of good courage, don't be afraid nor dismayed for the king of Assyria, nor for all the multitude who is with him; for there is a greater with us than with him: ^7

with him is an arm of flesh; but with us is Yahweh our God to help us, and to fight our battles.  The people rested themselves on the words of [[people/Hezekiah|Hezekiah]] king of Judah. ^8

After this did [[people/Sennacherib|Sennacherib]] king of Assyria send his servants to Jerusalem, (now he was before Lachish, and all his power with him), to [[people/Hezekiah|Hezekiah]] king of Judah, and to all Judah who were at Jerusalem, saying, ^9

Thus says [[people/Sennacherib|Sennacherib]] king of Assyria, Whereon do you trust, that you abide the siege in Jerusalem? ^10

Does not [[people/Hezekiah|Hezekiah]] persuade you, to give you over to die by famine and by thirst, saying, Yahweh our God will deliver us out of the hand of the king of Assyria? ^11

Has not the same [[people/Hezekiah|Hezekiah]] taken away his high places and his altars, and commanded Judah and Jerusalem, saying, You shall worship before one altar, and on it shall you burn incense? ^12

Don't you know what I and my fathers have done to all the peoples of the lands?  Were the gods of the nations of the lands in any wise able to deliver their land out of my hand? ^13

Who was there among all the gods of those nations which my fathers utterly destroyed, that could deliver his people out of my hand, that your [[people/YHVH|God]] should be able to deliver you out of my hand? ^14

Now therefore don't let [[people/Hezekiah|Hezekiah]] deceive you, nor persuade you after this manner, neither believe you him; for no god of any nation or kingdom was able to deliver his people out of my hand, and out of the hand of my fathers: how much less shall your [[people/YHVH|God]] deliver you out of my hand? ^15

His servants spoke yet more against Yahweh God, and against his servant [[people/Hezekiah|Hezekiah]]. ^16

He wrote also letters, to rail on Yahweh, the [[people/YHVH|God]] of Israel, and to speak against him, saying, As the gods of the nations of the lands, which have not delivered their people out of my hand, so shall the God of [[people/Hezekiah|Hezekiah]] not deliver his people out of my hand. ^17

They cried with a loud voice in the Jews' language to the people of Jerusalem who were on the wall, to frighten them, and to trouble them; that they might take the city. ^18

They spoke of the [[people/YHVH|God]] of Jerusalem, as of the gods of the peoples of the earth, which are the work of men's hands. ^19

Hezekiah the king, and [[people/Isaiah|Isaiah]] the prophet the son of [[people/Amoz|Amoz]], prayed because of this, and cried to heaven. ^20

Yahweh sent an angel, who cut off all the mighty men of valor, and the leaders and captains, in the camp of the king of Assyria. So he returned with shame of face to his own land. When he was come into the house of his god, those who came forth from his own bowels killed him there with the sword. ^21

Thus Yahweh saved [[people/Hezekiah|Hezekiah]] and the inhabitants of Jerusalem from the hand of [[people/Sennacherib|Sennacherib]] the king of Assyria, and from the hand of all [others], and guided them on every side. ^22

Many brought gifts to Yahweh to Jerusalem, and precious things to [[people/Hezekiah|Hezekiah]] king of Judah; so that he was exalted in the sight of all nations from thenceforth. ^23

In those days [[people/Hezekiah|Hezekiah]] was sick even to death:  and he prayed to Yahweh; and he spoke to him, and gave him a sign. ^24

But [[people/Hezekiah|Hezekiah]] didn't render again according to the benefit done to him; for his heart was lifted up:  therefore there was wrath on him, and on Judah and Jerusalem. ^25

Notwithstanding [[people/Hezekiah|Hezekiah]] humbled himself for the pride of his heart, both he and the inhabitants of Jerusalem, so that the wrath of Yahweh didn't come on them in the days of Hezekiah. ^26

[[people/Hezekiah|Hezekiah]] had exceeding much riches and honor: and he provided him treasuries for silver, and for gold, and for precious stones, and for spices, and for shields, and for all manner of goodly vessels; ^27

storehouses also for the increase of grain and new wine and oil; and stalls for all manner of animals, and flocks in folds. ^28

Moreover he provided him cities, and possessions of flocks and herds in abundance; for [[people/YHVH|God]] had given him very much substance. ^29

This same [[people/Hezekiah|Hezekiah]] also stopped the upper spring of the waters of Gihon, and brought them straight down on the west side of the city of David.  Hezekiah prospered in all his works. ^30

However in [the business of] the ambassadors of the princes of Babylon, who sent to him to inquire of the wonder that was done in the land, [[people/YHVH|God]] left him, to try him, that he might know all that was in his heart. ^31

Now the rest of the acts of [[people/Hezekiah|Hezekiah]], and his good deeds, behold, they are written in the vision of [[people/Isaiah|Isaiah]] the prophet the son of [[people/Amoz|Amoz]], in the book of the kings of Judah and Israel. ^32

[[people/Hezekiah|Hezekiah]] slept with his fathers, and they buried him in the ascent of the tombs of the sons of [[people/David|David]]:  and all Judah and the inhabitants of Jerusalem did him honor at his death. [[people/Manasseh_3|Manasseh]] his son reigned in his place. ^33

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