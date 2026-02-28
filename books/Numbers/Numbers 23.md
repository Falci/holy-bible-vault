---
type: chapter
book: Numbers 
book_id: 4 
chapter: 23
verses: 30
---
# Numbers 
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
[[people/Balaam|Balaam]] said to [[people/Balak|Balak]], Build me here seven altars, and prepare me here seven bulls and seven rams. ^1

[[people/Balak|Balak]] did as [[people/Balaam|Balaam]] had spoken; and Balak and Balaam offered on every altar a bull and a ram. ^2

[[people/Balaam|Balaam]] said to [[people/Balak|Balak]], Stand by your burnt offering, and I will go: perhaps Yahweh will come to meet me; and whatever he shows me I will tell you.  He went to a bare height. ^3

[[people/YHVH|God]] met [[people/Balaam|Balaam]]:  and he said to him, I have prepared the seven altars, and I have offered up a bull and a ram on every altar. ^4

Yahweh put a word in [[people/Balaam|Balaam]]'s mouth, and said, Return to [[people/Balak|Balak]], and thus you shall speak. ^5

He returned to him, and behold, he was standing by his burnt offering, he, and all the princes of Moab. ^6

He took up his parable, and said, From Aram has [[people/Balak|Balak]] brought me, The king of Moab from the mountains of the East:  Come, curse me Jacob, Come, defy Israel. ^7

How shall I curse, whom [[people/YHVH|God]] has not cursed?  How shall I defy, whom Yahweh has not defied? ^8

For from the top of the rocks I see him, From the hills I see him: behold, it is a people that dwells alone, And shall not be reckoned among the nations. ^9

Who can count the dust of Jacob, Or number the fourth part of Israel?  Let me die the death of the righteous, Let my last end be like his! ^10

[[people/Balak|Balak]] said to [[people/Balaam|Balaam]], What have you done to me? I took you to curse my enemies, and behold, you have blessed them altogether. ^11

He answered and said, Must I not take heed to speak that which Yahweh puts in my mouth? ^12

[[people/Balak|Balak]] said to him, Please come with me to another place, from whence you may see them; you shall see but the utmost part of them, and shall not see them all:  and curse me them from there. ^13

He took him into the field of Zophim, to the top of Pisgah, and built seven altars, and offered up a bull and a ram on every altar. ^14

He said to [[people/Balak|Balak]], Stand here by your burnt offering, while I meet [Yahweh] yonder. ^15

Yahweh met [[people/Balaam|Balaam]], and put a word in his mouth, and said, Return to [[people/Balak|Balak]], and thus shall you speak. ^16

He came to him, and behold, he was standing by his burnt offering, and the princes of Moab with him.  [[people/Balak|Balak]] said to him, What has Yahweh spoken? ^17

He took up his parable, and said, Rise up, [[people/Balak|Balak]], and hear! Listen to me, you son of [[people/Zippor|Zippor]]. ^18

[[people/YHVH|God]] is not a man, that he should lie, nor the son of man, that he should repent.  Has he said, and will he not do it? Or has he spoken, and will he not make it good? ^19

Behold, I have received a command to bless.  He has blessed, and I can't reverse it. ^20

He has not seen iniquity in Jacob.  Neither has he seen perverseness in Israel.  Yahweh his God is with him. The shout of a king is among them. ^21

[[people/YHVH|God]] brings them out of Egypt.  He has as it were the strength of the wild ox. ^22

Surely there is no enchantment with Jacob; Neither is there any divination with Israel.  Now it shall be said of Jacob and of Israel, What has [[people/YHVH|God]] done! ^23

Behold, the people rises up as a lioness, As a lion he lifts himself up.  He shall not lie down until he eat of the prey, and drinks the blood of the slain. ^24

[[people/Balak|Balak]] said to [[people/Balaam|Balaam]], Neither curse them at all, nor bless them at all. ^25

But [[people/Balaam|Balaam]] answered [[people/Balak|Balak]], Didn't I tell you, saying, All that Yahweh speaks, that I must do? ^26

[[people/Balak|Balak]] said to [[people/Balaam|Balaam]], Come now, I will take you to another place; peradventure it will please [[people/YHVH|God]] that you may curse me them from there. ^27

[[people/Balak|Balak]] took [[people/Balaam|Balaam]] to the top of Peor, that looks down on the desert. ^28

[[people/Balaam|Balaam]] said to [[people/Balak|Balak]], Build me here seven altars, and prepare me here seven bulls and seven rams. ^29

[[people/Balak|Balak]] did as [[people/Balaam|Balaam]] had said, and offered up a bull and a ram on every altar. ^30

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