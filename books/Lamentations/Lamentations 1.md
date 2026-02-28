---
type: chapter
book: Lamentations 
book_id: 25 
chapter: 1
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
## Chapter 1
How the city sits solitary, that was full of people! She has become as a widow, who was great among the nations! She who was a princess among the provinces is become tributary! ^1

She weeps sore in the night, and her tears are on her cheeks; among all her lovers she has none to comfort her: All her friends have dealt treacherously with her; they are become her enemies. ^2

Judah is gone into captivity because of affliction, and because of great servitude; she dwells among the nations, she finds no rest: all her persecutors overtook her within the straits. ^3

The ways of Zion do mourn, because none come to the solemn assembly; all her gates are desolate, her priests do sigh: her virgins are afflicted, and she herself is in bitterness. ^4

Her adversaries are become the head, her enemies prosper; for Yahweh has afflicted her for the multitude of her transgressions: her young children are gone into captivity before the adversary. ^5

From the daughter of Zion all her majesty is departed: her princes are become like harts that find no pasture, they are gone without strength before the pursuer. ^6

Jerusalem remembers in the days of her affliction and of her miseries all her pleasant things that were from the days of old: when her people fell into the hand of the adversary, and none did help her, The adversaries saw her, they did mock at her desolations. ^7

Jerusalem has grievously sinned; therefore she is become as an unclean thing; all who honored her despise her, because they have seen her nakedness:  yes, she sighs, and turns backward. ^8

Her filthiness was in her skirts; she didn't remember her latter end; therefore is she come down wonderfully; she has no comforter: see, Yahweh, my affliction; for the enemy has magnified himself. ^9

The adversary has spread out his hand on all her pleasant things: for she has seen that the nations are entered into her sanctuary, concerning whom you did command that they should not enter into your assembly. ^10

All her people sigh, they seek bread; they have given their pleasant things for food to refresh the soul:  look, Yahweh, and see; for I am become abject. ^11

Is it nothing to you, all you who pass by?  Look, and see if there be any sorrow like my sorrow, which is brought on me, With which Yahweh has afflicted [me] in the day of his fierce anger. ^12

From on high has he sent fire into my bones, and it prevails against them; He has spread a net for my feet, he has turned me back:  He has made me desolate and faint all the day. ^13

The yoke of my transgressions is bound by his hand; They are knit together, they are come up on my neck; he has made my strength to fail:  The [[people/YHVH|Lord]] has delivered me into their hands, against whom I am not able to stand. ^14

The [[people/YHVH|Lord]] has set at nothing all my mighty men in the midst of me; He has called a solemn assembly against me to crush my young men: The Lord has trodden as in a winepress the virgin daughter of Judah. ^15

For these things I weep; my eye, my eye runs down with water; Because the comforter who should refresh my soul is far from me: My children are desolate, because the enemy has prevailed. ^16

Zion spreads forth her hands; there is none to comfort her; Yahweh has commanded concerning [[people/Jacob|Jacob]], that those who are round about him should be his adversaries:  Jerusalem is among them as an unclean thing. ^17

Yahweh is righteous; for I have rebelled against his commandment: Please hear all you peoples, and see my sorrow: My virgins and my young men are gone into captivity. ^18

I called for my lovers, [but] they deceived me: My priests and my elders gave up the spirit in the city, While they sought them food to refresh their souls. ^19

See, Yahweh; for I am in distress; my heart is troubled; My heart is turned within me; for I have grievously rebelled: Abroad the sword bereaves, at home there is as death. ^20

They have heard that I sigh; there is none to comfort me; All my enemies have heard of my trouble; they are glad that you have done it:  You will bring the day that you have proclaimed, and they shall be like me. ^21

Let all their wickedness come before you; Do to them, as you have done to me for all my transgressions: For my sighs are many, and my heart is faint. ^22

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