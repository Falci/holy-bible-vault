---
type: chapter
book: Psalms 
book_id: 19 
chapter: 106
verses: 48
---
# Psalms 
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
## Chapter 106
Praise Yahweh!  Give thanks to Yahweh, for he is good, for his loving kindness endures forever. ^1

Who can utter the mighty acts of Yahweh, or fully declare all his praise? ^2

Blessed are those who keep justice.  Blessed is one who does what is right at all times. ^3

Remember me, Yahweh, with the favor that you show to your people. Visit me with your salvation, ^4

that I may see the prosperity of your chosen, that I may rejoice in the gladness of your nation, that I may glory with your inheritance. ^5

We have sinned with our fathers.  We have committed iniquity. We have done wickedly. ^6

Our fathers didn't understand your wonders in Egypt.  They didn't remember the multitude of your loving kindnesses, but were rebellious at the sea, even at the Red Sea{or, Sea of Reeds}. ^7

Nevertheless he saved them for his name's sake, that he might make his mighty power known. ^8

He rebuked the Red Sea{or, Sea of Reeds} also, and it was dried up; so he led them through the depths, as through a desert. ^9

He saved them from the hand of him who hated them, and redeemed them from the hand of the enemy. ^10

The waters covered their adversaries.  There was not one of them left. ^11

Then they believed his words.  They sang his praise. ^12

They soon forgot his works.  They didn't wait for his counsel, ^13

but gave in to craving in the desert, and tested [[people/YHVH|God]] in the wasteland. ^14

He gave them their request, but sent leanness into their soul. ^15

They envied [[people/Moses|Moses]] also in the camp, and [[people/Aaron|Aaron]], Yahweh's saint. ^16

The earth opened and swallowed up [[people/Dathan|Dathan]], and covered the company of [[people/Abiram|Abiram]]. ^17

A fire was kindled in their company.  The flame burned up the wicked. ^18

They made a calf in Horeb, and worshiped a molten image. ^19

Thus they exchanged their glory for an image of a bull that eats grass. ^20

They forgot [[people/YHVH|God]], their [[people/YHVH|Savior]], who had done great things in Egypt, ^21

Wondrous works in the land of Ham, and awesome things by the Red Sea{or, Sea of Reeds}. ^22

Therefore he said that he would destroy them, had [[people/Moses|Moses]], his chosen, not stood before him in the breach, to turn away his wrath, so that he wouldn't destroy them. ^23

Yes, they despised the pleasant land.  They didn't believe his word, ^24

but murmured in their tents, and didn't listen to Yahweh's voice. ^25

Therefore he swore to them that he would overthrow them in the wilderness, ^26

that he would overthrow their seed among the nations, and scatter them in the lands. ^27

They joined themselves also to Baal Peor, and ate the sacrifices of the dead. ^28

Thus they provoked him to anger with their deeds. The plague broke in on them. ^29

Then [[people/Phinehas|Phinehas]] stood up, and executed judgment, so the plague was stopped. ^30

That was credited to him for righteousness, for all generations to come. ^31

They angered him also at the waters of Meribah, so that [[people/Moses|Moses]] was troubled for their sakes; ^32

because they were rebellious against his spirit, he spoke rashly with his lips. ^33

They didn't destroy the peoples, as Yahweh commanded them, ^34

but mixed themselves with the nations, and learned their works. ^35

They served their idols, which became a snare to them. ^36

Yes, they sacrificed their sons and their daughters to demons. ^37

They shed innocent blood, even the blood of their sons and of their daughters, whom they sacrificed to the idols of Canaan. The land was polluted with blood. ^38

Thus were they defiled with their works, and prostituted themselves in their deeds. ^39

Therefore Yahweh burned with anger against his people. He abhorred his inheritance. ^40

He gave them into the hand of the nations.  Those who hated them ruled over them. ^41

Their enemies also oppressed them.  They were brought into subjection under their hand. ^42

Many times he delivered them, but they were rebellious in their counsel, and were brought low in their iniquity. ^43

Nevertheless he regarded their distress, when he heard their cry. ^44

He remembered for them his covenant, and repented according to the multitude of his loving kindnesses. ^45

He made them also to be pitied by all those who carried them captive. ^46

Save us, Yahweh, our God, gather us from among the nations, to give thanks to your holy name, to triumph in your praise! ^47

Blessed be Yahweh, the God of Israel, from everlasting even to everlasting!  Let all the people say, "Amen." Praise Yah! ^48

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