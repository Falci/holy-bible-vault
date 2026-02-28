---
type: chapter
book: Genesis 
book_id: 1 
chapter: 19
verses: 38
---
# Genesis 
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
The two angels came to Sodom at evening.  [[people/Lot|Lot]] sat in the gate of Sodom.  Lot saw them, and rose up to meet them. He bowed himself with his face to the earth, ^1

and he said, "See now, my lords, please turn aside into your servant's house, stay all night, wash your feet, and you will rise up early, and go on your way." They said, "No, but we will stay in the street all night." ^2

He urged them greatly, and they came in with him, and entered into his house.  He made them a feast, and baked unleavened bread, and they ate. ^3

But before they lay down, the men of the city, the men of Sodom, surrounded the house, both young and old, all the people from every quarter. ^4

They called to [[people/Lot|Lot]], and said to him, "Where are the men who came in to you this night?  Bring them out to us, that we may have sex with them." ^5

[[people/Lot|Lot]] went out to them to the door, and shut the door after him. ^6

He said, "Please, my brothers, don't act so wickedly. ^7

See now, I have two virgin daughters.  Please let me bring them out to you, and you may do to them what seems good to you. Only don't do anything to these men, because they have come under the shadow of my roof." ^8

They said, "Stand back!"  They said, "This one fellow came in to live as a foreigner, and he appoints himself a judge. Now will we deal worse with you, than with them!" They pressed hard on the man [[people/Lot|Lot]], and drew near to break the door. ^9

But the men put forth their hand, and brought Lot into the house to them, and shut the door. ^10

They struck the men who were at the door of the house with blindness, both small and great, so that they wearied themselves to find the door. ^11

The men said to [[people/Lot|Lot]], "Do you have anybody else here? Sons-in-law, your sons, your daughters, and whoever you have in the city, bring them out of the place: ^12

for we will destroy this place, because the outcry against them has grown great before Yahweh that Yahweh has sent us to destroy it." ^13

[[people/Lot|Lot]] went out, and spoke to his sons-in-law, who were pledged to marry his daughters, and said, "Get up! Get out of this place, for Yahweh will destroy the city." But he seemed to his sons-in-law to be joking. ^14

When the morning came, then the angels hurried [[people/Lot|Lot]], saying, "Get up! Take your wife, and your two daughters who are here, lest you be consumed in the iniquity of the city." ^15

But he lingered; and the men grabbed his hand, his wife's hand, and his two daughters' hands, Yahweh being merciful to him; and they took him out, and set him outside of the city. ^16

It came to pass, when they had taken them out, that he said, "Escape for your life!  Don't look behind you, and don't stay anywhere in the plain.  Escape to the mountains, lest you be consumed!" ^17

[[people/Lot|Lot]] said to them, "Oh, not so, my lord. ^18

See now, your servant has found favor in your sight, and you have magnified your loving kindness, which you have shown to me in saving my life.  I can't escape to the mountain, lest evil overtake me, and I die. ^19

See now, this city is near to flee to, and it is a little one. Oh let me escape there (isn't it a little one?), and my soul will live." ^20

He said to him, "Behold, I have granted your request concerning this thing also, that I will not overthrow the city of which you have spoken. ^21

Hurry, escape there, for I can't do anything until you get there." Therefore the name of the city was called Zoar.{Zoar means "little."} ^22

The sun had risen on the earth when [[people/Lot|Lot]] came to Zoar. ^23

Then Yahweh rained on Sodom and on Gomorrah sulfur and fire from Yahweh out of the sky. ^24

He overthrew those cities, all the plain, all the inhabitants of the cities, and that which grew on the ground. ^25

But his wife looked back from behind him, and she became a pillar of salt. ^26

[[people/Abram|Abraham]] got up early in the morning to the place where he had stood before Yahweh. ^27

He looked toward Sodom and Gomorrah, and toward all the land of the plain, and looked, and saw that the smoke of the land went up as the smoke of a furnace. ^28

It happened, when [[people/YHVH|God]] destroyed the cities of the plain, that God remembered [[people/Abram|Abraham]], and sent [[people/Lot|Lot]] out of the middle of the overthrow, when he overthrew the cities in which Lot lived. ^29

[[people/Lot|Lot]] went up out of Zoar, and lived in the mountain, and his two daughters with him; for he was afraid to live in Zoar. He lived in a cave with his two daughters. ^30

The firstborn said to the younger, "Our father is old, and there is not a man in the earth to come in to us after the manner of all the earth. ^31

Come, let's make our father drink wine, and we will lie with him, that we may preserve our father's seed." ^32

They made their father drink wine that night: and the firstborn went in, and lay with her father. He didn't know when she lay down, nor when she arose. ^33

It came to pass on the next day, that the firstborn said to the younger, "Behold, I lay last night with my father. Let us make him drink wine again, tonight.  You go in, and lie with him, that we may preserve our father's seed." ^34

They made their father drink wine that night also. The younger went and lay with him.  He didn't know when she lay down, nor when she got up. ^35

Thus both of [[people/Lot|Lot]]'s daughters were with child by their father. ^36

The firstborn bore a son, and named him [[people/Moab|Moab]].  He is the father of the Moabites to this day. ^37

The younger also bore a son, and called his name Ben Ammi. He is the father of the children of [[people/Ben-ammi|Ammon]] to this day. ^38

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