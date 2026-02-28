---
type: chapter
book: Lamentations 
book_id: 25 
chapter: 2
verses: 22
---
# Lamentations 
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
## Chapter 2
How has the [[people/YHVH|Lord]] covered the daughter of Zion with a cloud in his anger!  He has cast down from heaven to the earth the beauty of [[people/Jacob|Israel]], And hasn't remembered his footstool in the day of his anger. ^1

The [[people/YHVH|Lord]] has swallowed up all the habitations of Jacob, and has not pitied:  He has thrown down in his wrath the strongholds of the daughter of Judah; He has brought them down to the ground; he has profaned the kingdom and the princes of it. ^2

He has cut off in fierce anger all the horn of [[people/Jacob|Israel]]; He has drawn back his right hand from before the enemy:  He has burned up [[people/Jacob|Jacob]] like a flaming fire, which devours round about. ^3

He has bent his bow like an enemy, he has stood with his right hand as an adversary, Has killed all that were pleasant to the eye: In the tent of the daughter of Zion he has poured out his wrath like fire. ^4

The [[people/YHVH|Lord]] is become as an enemy, he has swallowed up Israel; He has swallowed up all her palaces, he has destroyed his strongholds; He has multiplied in the daughter of Judah mourning and lamentation. ^5

He has violently taken away his tent, as if it were of a garden; he has destroyed his place of assembly:  Yahweh has caused solemn assembly and Sabbath to be forgotten in Zion, Has despised in the indignation of his anger the king and the priest. ^6

The [[people/YHVH|Lord]] has cast off his altar, he has abhorred his sanctuary; He has given up into the hand of the enemy the walls of her palaces: They have made a noise in the house of Yahweh, as in the day of a solemn assembly. ^7

Yahweh has purposed to destroy the wall of the daughter of Zion; He has stretched out the line, he has not withdrawn his hand from destroying; He has made the rampart and wall to lament; they languish together. ^8

Her gates are sunk into the ground; he has destroyed and broken her bars:  Her king and her princes are among the nations where the law is not; Yes, her prophets find no vision from Yahweh. ^9

The elders of the daughter of Zion sit on the ground, they keep silence; They have cast up dust on their heads; they have girded themselves with sackcloth:  The virgins of Jerusalem hang down their heads to the ground. ^10

My eyes do fail with tears, my heart is troubled; My liver is poured on the earth, because of the destruction of the daughter of my people, Because the young children and the infants swoon in the streets of the city. ^11

They tell their mothers, Where is grain and wine? When they swoon as the wounded in the streets of the city, When their soul is poured out into their mothers' bosom. ^12

What shall I testify to you? what shall I liken to you, daughter of Jerusalem?  What shall I compare to you, that I may comfort you, virgin daughter of Zion?  For your breach is great like the sea:  who can heal you? ^13

Your prophets have seen for you false and foolish visions; They have not uncovered your iniquity, to bring back your captivity, But have seen for you false oracles and causes of banishment. ^14

All that pass by clap their hands at you; They hiss and wag their head at the daughter of Jerusalem, [saying], Is this the city that men called The perfection of beauty, The joy of the whole earth? ^15

All your enemies have opened their mouth wide against you; They hiss and gnash the teeth; they say, We have swallowed her up; Certainly this is the day that we looked for; we have found, we have seen it. ^16

Yahweh has done that which he purposed; he has fulfilled his word that he commanded in the days of old; He has thrown down, and has not pitied:  He has caused the enemy to rejoice over you; he has exalted the horn of your adversaries. ^17

Their heart cried to the [[people/YHVH|Lord]]:  wall of the daughter of Zion, let tears run down like a river day and night; Give yourself no respite; don't let the apple of your eye cease. ^18

Arise, cry out in the night, at the beginning of the watches; Pour out your heart like water before the face of the [[people/YHVH|Lord]]:  Lift up your hands toward him for the life of your young children, that faint for hunger at the head of every street. ^19

Look, Yahweh, and see to whom you have done thus!  Shall the women eat their fruit, the children that are dandled in the hands? Shall the priest and the prophet be killed in the sanctuary of the [[people/YHVH|Lord]]? ^20

The youth and the old man lie on the ground in the streets; My virgins and my young men are fallen by the sword: You have killed them in the day of your anger; you have slaughtered, [and] not pitied. ^21

You have called, as in the day of a solemn assembly, my terrors on every side; There was none that escaped or remained in the day of Yahweh's anger:  Those that I have dandled and brought up has my enemy consumed. ^22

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