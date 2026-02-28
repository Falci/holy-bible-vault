---
type: chapter
book: Psalms 
book_id: 19 
chapter: 78
verses: 72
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
## Chapter 78
<<A contemplation by Asaph.>> Hear my teaching, my people. Turn your ears to the words of my mouth. ^1

I will open my mouth in a parable.  I will utter dark sayings of old, ^2

Which we have heard and known, and our fathers have told us. ^3

We will not hide them from their children, telling to the generation to come the praises of Yahweh, his strength, and his wondrous works that he has done. ^4

For he established a testimony in Jacob, and appointed a teaching in Israel, which he commanded our fathers, that they should make them known to their children; ^5

that the generation to come might know, even the children who should be born; who should arise and tell their children, ^6

that they might set their hope in [[people/YHVH|God]], and not forget the works of God, but keep his commandments, ^7

and might not be as their fathers, a stubborn and rebellious generation, a generation that didn't make their hearts loyal, whose spirit was not steadfast with [[people/YHVH|God]]. ^8

The children of [[people/Ephraim|Ephraim]], being armed and carrying bows, turned back in the day of battle. ^9

They didn't keep [[people/YHVH|God]]'s covenant, and refused to walk in his law. ^10

They forgot his doings, his wondrous works that he had shown them. ^11

He did marvelous things in the sight of their fathers, in the land of Egypt, in the field of Zoan. ^12

He split the sea, and caused them to pass through. He made the waters stand as a heap. ^13

In the daytime he also led them with a cloud, and all night with a light of fire. ^14

He split rocks in the wilderness, and gave them drink abundantly as out of the depths. ^15

He brought streams also out of the rock, and caused waters to run down like rivers. ^16

Yet they still went on to sin against him, to rebel against [[people/YHVH|the Most High]] in the desert. ^17

They tempted [[people/YHVH|God]] in their heart by asking food according to their desire. ^18

Yes, they spoke against [[people/YHVH|God]].  They said, "Can God prepare a table in the wilderness? ^19

Behold, he struck the rock, so that waters gushed out, and streams overflowed.  Can he give bread also? Will he provide flesh for his people?" ^20

Therefore Yahweh heard, and was angry.  A fire was kindled against Jacob, anger also went up against Israel, ^21

because they didn't believe in [[people/YHVH|God]], and didn't trust in his salvation. ^22

Yet he commanded the skies above, and opened the doors of heaven. ^23

He rained down manna on them to eat, and gave them food from the sky. ^24

Man ate the bread of angels.  He sent them food to the full. ^25

He caused the east wind to blow in the sky.  By his power he guided the south wind. ^26

He rained also flesh on them as the dust; winged birds as the sand of the seas. ^27

He let them fall in the midst of their camp, around their habitations. ^28

So they ate, and were well filled.  He gave them their own desire. ^29

They didn't turn from their cravings.  Their food was yet in their mouths, ^30

when the anger of [[people/YHVH|God]] went up against them, killed some of the fattest of them, and struck down the young men of Israel. ^31

For all this they still sinned, and didn't believe in his wondrous works. ^32

Therefore he consumed their days in vanity, and their years in terror. ^33

When he killed them, then they inquired after him. They returned and sought [[people/YHVH|God]] earnestly. ^34

They remembered that God was their rock, the Most High God, their redeemer. ^35

But they flattered him with their mouth, and lied to him with their tongue. ^36

For their heart was not right with him, neither were they faithful in his covenant. ^37

But he, being merciful, forgave iniquity, and didn't destroy them. Yes, many times he turned his anger away, and didn't stir up all his wrath. ^38

He remembered that they were but flesh, a wind that passes away, and doesn't come again. ^39

How often they rebelled against him in the wilderness, and grieved him in the desert! ^40

They turned again and tempted [[people/YHVH|God]], and provoked the [[people/YHVH|Holy One of Israel]]. ^41

They didn't remember his hand, nor the day when he redeemed them from the adversary; ^42

how he set his signs in Egypt, his wonders in the field of Zoan, ^43

he turned their rivers into blood, and their streams, so that they could not drink. ^44

He sent among them swarms of flies, which devoured them; and frogs, which destroyed them. ^45

He gave also their increase to the caterpillar, and their labor to the locust. ^46

He destroyed their vines with hail, their sycamore fig trees with frost. ^47

He gave over their livestock also to the hail, and their flocks to hot thunderbolts. ^48

He threw on them the fierceness of his anger, wrath, indignation, and trouble, and a band of angels of evil. ^49

He made a path for his anger.  He didn't spare their soul from death, but gave their life over to the pestilence, ^50

and struck all the firstborn in Egypt, the chief of their strength in the tents of [[people/Ham|Ham]]. ^51

But he led forth his own people like sheep, and guided them in the wilderness like a flock. ^52

He led them safely, so that they weren't afraid, but the sea overwhelmed their enemies. ^53

He brought them to the border of his sanctuary, to this mountain, which his right hand had taken. ^54

He also drove out the nations before them, allotted them for an inheritance by line, and made the tribes of [[people/Jacob|Israel]] to dwell in their tents. ^55

Yet they tempted and rebelled against the Most High God, and didn't keep his testimonies; ^56

but turned back, and dealt treacherously like their fathers. They were turned aside like a deceitful bow. ^57

For they provoked him to anger with their high places, and moved him to jealousy with their engraved images. ^58

When [[people/YHVH|God]] heard this, he was angry, and greatly abhorred Israel; ^59

So that he forsook the tent of Shiloh, the tent which he placed among men; ^60

and delivered his strength into captivity, his glory into the adversary's hand. ^61

He also gave his people over to the sword, and was angry with his inheritance. ^62

Fire devoured their young men.  Their virgins had no wedding song. ^63

Their priests fell by the sword, and their widows couldn't weep. ^64

Then the [[people/YHVH|Lord]] awakened as one out of sleep, like a mighty man who shouts by reason of wine. ^65

He struck his adversaries backward.  He put them to a perpetual reproach. ^66

Moreover he rejected the tent of Joseph, and didn't choose the tribe of Ephraim, ^67

But chose the tribe of Judah, Mount Zion which he loved. ^68

He built his sanctuary like the heights, like the earth which he has established forever. ^69

He also chose [[people/David|David]] his servant, and took him from the sheepfolds; ^70

from following the ewes that have their young, he brought him to be the shepherd of Jacob, his people, and Israel, his inheritance. ^71

So he was their shepherd according to the integrity of his heart, and guided them by the skillfulness of his hands. ^72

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