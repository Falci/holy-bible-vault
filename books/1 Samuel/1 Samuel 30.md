---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 30
verses: 31
---
# 1 Samuel 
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
## Chapter 30
It happened, when [[people/David|David]] and his men were come to Ziklag on the third day, that the Amalekites had made a raid on the South, and on Ziklag, and had struck Ziklag, and burned it with fire, ^1

and had taken captive the women [and all] who were therein, both small and great:  they didn't kill any, but carried them off, and went their way. ^2

When [[people/David|David]] and his men came to the city, behold, it was burned with fire; and their wives, and their sons, and their daughters, were taken captive. ^3

Then [[people/David|David]] and the people who were with him lifted up their voice and wept, until they had no more power to weep. ^4

[[people/David|David]]'s two wives were taken captive, [[people/Ahinoam_2|Ahinoam]] the Jezreelitess, and [[people/Abigail|Abigail]] the wife of [[people/Nabal|Nabal]] the Carmelite. ^5

[[people/David|David]] was greatly distressed; for the people spoke of stoning him, because the soul of all the people was grieved, every man for his sons and for his daughters:  but David strengthened himself in Yahweh his God. ^6

[[people/David|David]] said to [[people/Abiathar|Abiathar]] the priest, the son of [[people/Ahimelech|Ahimelech]], Please bring me here the ephod.  Abiathar brought there the ephod to David. ^7

[[people/David|David]] inquired of Yahweh, saying, If I pursue after this troop, shall I overtake them?  He answered him, Pursue; for you shall surely overtake [them], and shall without fail recover [all]. ^8

So [[people/David|David]] went, he and the six hundred men who were with him, and came to the brook Besor, where those who were left behind stayed. ^9

But [[people/David|David]] pursued, he and four hundred men; for two hundred stayed behind, who were so faint that they couldn't go over the brook Besor. ^10

They found an Egyptian in the field, and brought him to [[people/David|David]], and gave him bread, and he ate; and they gave him water to drink. ^11

They gave him a piece of a cake of figs, and two clusters of raisins: and when he had eaten, his spirit came again to him; for he had eaten no bread, nor drunk any water, three days and three nights. ^12

[[people/David|David]] said to him, To whom belong you? and whence are you? He said, I am a young man of Egypt, servant to an Amalekite; and my master left me, because three days ago I fell sick. ^13

We made a raid on the South of the Cherethites, and on that which belongs to Judah, and on the South of Caleb; and we burned Ziklag with fire. ^14

[[people/David|David]] said to him, Will you bring me down to this troop? He said, Swear to me by [[people/YHVH|God]], that you will neither kill me, nor deliver me up into the hands of my master, and I will bring you down to this troop. ^15

When he had brought him down, behold, they were spread abroad over all the ground, eating and drinking, and dancing, because of all the great spoil that they had taken out of the land of the Philistines, and out of the land of Judah. ^16

[[people/David|David]] struck them from the twilight even to the evening of the next day:  and there not a man of them escaped, except four hundred young men, who rode on camels and fled. ^17

[[people/David|David]] recovered all that the Amalekites had taken; and David rescued his two wives. ^18

There was nothing lacking to them, neither small nor great, neither sons nor daughters, neither spoil, nor anything that they had taken to them:  [[people/David|David]] brought back all. ^19

[[people/David|David]] took all the flocks and the herds, [which] they drove before those [other] livestock, and said, This is David's spoil. ^20

[[people/David|David]] came to the two hundred men, who were so faint that they could not follow David, whom also they had made to abide at the brook Besor; and they went forth to meet David, and to meet the people who were with him:  and when David came near to the people, he greeted them. ^21

Then answered all the wicked men and base fellows, of those who went with [[people/David|David]], and said, Because they didn't go with us, we will not give them anything of the spoil that we have recovered, except to every man his wife and his children, that he may lead them away, and depart. ^22

Then said [[people/David|David]], You shall not do so, my brothers, with that which Yahweh has given to us, who has preserved us, and delivered the troop that came against us into our hand. ^23

Who will listen to you in this matter? for as his share is who goes down to the battle, so shall his share be who tarries by the baggage:  they shall share alike. ^24

It was so from that day forward, that he made it a statute and an ordinance for Israel to this day. ^25

When [[people/David|David]] came to Ziklag, he sent of the spoil to the elders of Judah, even to his friends, saying, Behold, a present for you of the spoil of the enemies of Yahweh: ^26

To those who were in Bethel, and to those who were in Ramoth of the South, and to those who were in Jattir, ^27

and to those who were in Aroer, and to those who were in Siphmoth, and to those who were in Eshtemoa, ^28

and to those who were in Racal, and to those who were in the cities of the Jerahmeelites, and to those who were in the cities of the Kenites, ^29

and to those who were in Hormah, and to those who were in Borashan, and to those who were in Athach, ^30

and to those who were in Hebron, and to all the places where [[people/David|David]] himself and his men used to stay. ^31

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