---
type: chapter
book: Deuteronomy 
book_id: 5 
chapter: 3
verses: 29
---
# Deuteronomy 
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
## Chapter 3
Then we turned, and went up the way to Bashan:  and [[people/Og|Og]] the king of Bashan came out against us, he and all his people, to battle at Edrei. ^1

Yahweh said to me, Don't fear him; for I have delivered him, and all his people, and his land, into your hand; and you shall do to him as you did to [[people/Sihon|Sihon]] king of the Amorites, who lived at Heshbon. ^2

So Yahweh our God delivered into our hand [[people/Og|Og]] also, the king of Bashan, and all his people:  and we struck him until none was left to him remaining. ^3

We took all his cities at that time; there was not a city which we didn't take from them; sixty cities, all the region of Argob, the kingdom of Og in Bashan. ^4

All these were cities fortified with high walls, gates, and bars; besides the unwalled towns a great many. ^5

We utterly destroyed them, as we did to [[people/Sihon|Sihon]] king of Heshbon, utterly destroying every inhabited city, with the women and the little ones. ^6

But all the livestock, and the spoil of the cities, we took for a prey to ourselves. ^7

We took the land at that time out of the hand of the two kings of the Amorites who were beyond the Jordan, from the valley of the Arnon to Mount Hermon; ^8

([which] Hermon the Sidonians call Sirion, and the Amorites call it Senir;) ^9

all the cities of the plain, and all Gilead, and all Bashan, to Salecah and Edrei, cities of the kingdom of [[people/Og|Og]] in Bashan. ^10

(For only [[people/Og|Og]] king of Bashan remained of the remnant of the Rephaim; behold, his bedstead was a bedstead of iron; isn't it in Rabbah of the children of [[people/Ben-ammi|Ammon]]? nine cubits was the length of it, and four cubits the breadth of it, after the cubit of a man.) ^11

This land we took in possession at that time:  from Aroer, which is by the valley of the Arnon, and half the hill country of Gilead, and the cities of it, gave I to the Reubenites and to the Gadites: ^12

and the rest of Gilead, and all Bashan, the kingdom of [[people/Og|Og]], gave I to the half-tribe of Manasseh; all the region of Argob, even all Bashan.  (The same is called the land of Rephaim. ^13

[[people/Jair|Jair]] the son of [[people/Manasseh|Manasseh]] took all the region of Argob, to the border of the Geshurites and the Maacathites, and called them, even Bashan, after his own name, Havvoth Jair, to this day.) ^14

I gave Gilead to [[people/Machir|Machir]]. ^15

To the Reubenites and to the Gadites I gave from Gilead even to the valley of the Arnon, the middle of the valley, and the border [of it], even to the river Jabbok, which is the border of the children of [[people/Ben-ammi|Ammon]]; ^16

the Arabah also, and the Jordan and the border [of it], from Chinnereth even to the sea of the Arabah, the Salt Sea, under the slopes of Pisgah eastward. ^17

I commanded you at that time, saying, Yahweh your God has given you this land to possess it:  you shall pass over armed before your brothers the children of [[people/Jacob|Israel]], all the men of valor. ^18

But your wives, and your little ones, and your livestock, (I know that you have much livestock), shall abide in your cities which I have given you, ^19

until Yahweh give rest to your brothers, as to you, and they also possess the land which Yahweh your God gives them beyond the Jordan:  then shall you return every man to his possession, which I have given you. ^20

I commanded [[people/Joshua|Joshua]] at that time, saying, Your eyes have seen all that Yahweh your God has done to these two kings: so shall Yahweh do to all the kingdoms where you go over. ^21

You shall not fear them; for Yahweh your God, he it is who fights for you. ^22

I begged Yahweh at that time, saying, ^23

Lord Yahweh, you have begun to show your servant your greatness, and your strong hand:  for what god is there in heaven or in earth, that can do according to your works, and according to your mighty acts? ^24

Please let me go over and see the good land that is beyond the Jordan, that goodly mountain, and Lebanon. ^25

But Yahweh was angry with me for your sakes, and didn't listen to me; and Yahweh said to me, Let it suffice you; speak no more to me of this matter. ^26

Go up to the top of Pisgah, and lift up your eyes westward, and northward, and southward, and eastward, and see with your eyes: for you shall not go over this Jordan. ^27

But charge [[people/Joshua|Joshua]], and encourage him, and strengthen him; for he shall go over before this people, and he shall cause them to inherit the land which you shall see. ^28

So we abode in the valley over against Beth Peor. ^29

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