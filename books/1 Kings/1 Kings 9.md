---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 9
verses: 28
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
## Chapter 9
It happened, when [[people/Solomon|Solomon]] had finished the building of the house of Yahweh, and the king's house, and all Solomon's desire which he was pleased to do, ^1

that Yahweh appeared to [[people/Solomon|Solomon]] the second time, as he had appeared to him at Gibeon. ^2

Yahweh said to him, I have heard your prayer and your supplication, that you have made before me:  I have made this house holy, which you have built, to put my name there forever; and my eyes and my heart shall be there perpetually. ^3

As for you, if you will walk before me, as [[people/David|David]] your father walked, in integrity of heart, and in uprightness, to do according to all that I have commanded you, and will keep my statutes and my ordinances; ^4

then I will establish the throne of your kingdom over Israel forever, according as I promised to [[people/David|David]] your father, saying, There shall not fail you a man on the throne of Israel. ^5

But if you shall turn away from following me, you or your children, and not keep my commandments and my statutes which I have set before you, but shall go and serve other gods, and worship them; ^6

then will I cut off Israel out of the land which I have given them; and this house, which I have made holy for my name, will I cast out of my sight; and Israel shall be a proverb and a byword among all peoples. ^7

Though this house is so high, yet shall everyone who passes by it be astonished, and shall hiss; and they shall say, Why has Yahweh done thus to this land, and to this house? ^8

and they shall answer, Because they forsook Yahweh their God, who brought forth their fathers out of the land of Egypt, and laid hold on other gods, and worshiped them, and served them: therefore has Yahweh brought all this evil on them. ^9

It happened at the end of twenty years, in which [[people/Solomon|Solomon]] had built the two houses, the house of Yahweh and the king's house ^10

(now [[people/Hiram|Hiram]] the king of Tyre had furnished [[people/Solomon|Solomon]] with cedar trees and fir trees, and with gold, according to all his desire), that then king Solomon gave Hiram twenty cities in the land of Galilee. ^11

[[people/Hiram|Hiram]] came out from Tyre to see the cities which [[people/Solomon|Solomon]] had given him; and they didn't please him. ^12

He said, What cities are these which you have given me, my brother? He called them the land of Cabul to this day. ^13

[[people/Hiram|Hiram]] sent to the king one hundred twenty talents of gold. ^14

This is the reason of the levy which king Solomon raised, to build the house of Yahweh, and his own house, and Millo, and the wall of Jerusalem, and Hazor, and Megiddo, and Gezer. ^15

[[people/Pharaoh_5|Pharaoh]] king of Egypt had gone up, and taken Gezer, and burnt it with fire, and slain the Canaanites who lived in the city, and given it for a portion to his daughter, [[people/Solomon|Solomon]]'s wife. ^16

[[people/Solomon|Solomon]] built Gezer, and Beth Horon the lower, ^17

and Baalath, and Tamar in the wilderness, in the land, ^18

and all the storage cities that [[people/Solomon|Solomon]] had, and the cities for his chariots, and the cities for his horsemen, and that which Solomon desired to build for his pleasure in Jerusalem, and in Lebanon, and in all the land of his dominion. ^19

As for all the people who were left of the Amorites, the Hittites, the Perizzites, the Hivites, and the Jebusites, who were not of the children of Israel; ^20

their children who were left after them in the land, whom the children of Israel were not able utterly to destroy, of them did [[people/Solomon|Solomon]] raise a levy of bondservants to this day. ^21

But of the children of Israel did [[people/Solomon|Solomon]] make no bondservants; but they were the men of war, and his servants, and his princes, and his captains, and rulers of his chariots and of his horsemen. ^22

These were the chief officers who were over [[people/Solomon|Solomon]]'s work, five hundred fifty, who bore rule over the people who labored in the work. ^23

But [[people/Pharaoh_5|Pharaoh]]'s daughter came up out of the city of David to her house which [Solomon] had built for her: then did he build Millo. ^24

Three times a year did [[people/Solomon|Solomon]] offer burnt offerings and peace offerings on the altar which he built to Yahweh, burning incense therewith, [on the altar] that was before Yahweh. So he finished the house. ^25

[[people/Solomon|King Solomon]] made a navy of ships in Ezion Geber, which is beside Eloth, on the shore of the Red Sea{or, Sea of Reeds}, in the land of Edom. ^26

[[people/Hiram|Hiram]] sent in the navy his servants, sailors who had knowledge of the sea, with the servants of [[people/Solomon|Solomon]]. ^27

They came to Ophir, and fetched from there gold, four hundred and twenty talents, and brought it to king Solomon. ^28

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