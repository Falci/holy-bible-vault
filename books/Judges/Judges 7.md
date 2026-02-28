---
type: chapter
book: Judges 
book_id: 7 
chapter: 7
verses: 25
---
# Judges 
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
## Chapter 7
Then [[people/Gideon|Jerubbaal]], who is [[people/Gideon|Gideon]], and all the people who were with him, rose up early, and encamped beside the spring of Harod: and the camp of Midian was on the north side of them, by the hill of Moreh, in the valley. ^1

Yahweh said to [[people/Gideon|Gideon]], The people who are with you are too many for me to give the Midianites into their hand, lest Israel vaunt themselves against me, saying, My own hand has saved me. ^2

Now therefore proclaim in the ears of the people, saying, Whoever is fearful and trembling, let him return and depart from Mount Gilead. There returned of the people twenty-two thousand; and there remained ten thousand. ^3

Yahweh said to [[people/Gideon|Gideon]], The people are yet too many; bring them down to the water, and I will try them for you there: and it shall be, that of whom I tell you, This shall go with you, the same shall go with you; and of whoever I tell you, This shall not go with you, the same shall not go. ^4

So he brought down the people to the water:  and Yahweh said to [[people/Gideon|Gideon]], Everyone who laps of the water with his tongue, as a dog laps, him shall you set by himself; likewise everyone who bows down on his knees to drink. ^5

The number of those who lapped, putting their hand to their mouth, was three hundred men:  but all the rest of the people bowed down on their knees to drink water. ^6

Yahweh said to [[people/Gideon|Gideon]], By the three hundred men who lapped will I save you, and deliver the Midianites into your hand; and let all the people go every man to his place. ^7

So the people took food in their hand, and their trumpets; and he sent all the men of Israel every man to his tent, but retained the three hundred men:  and the camp of Midian was beneath him in the valley. ^8

It happened the same night, that Yahweh said to him, Arise, get you down into the camp; for I have delivered it into your hand. ^9

But if you fear to go down, go you with [[people/Purah|Purah]] your servant down to the camp: ^10

and you shall hear what they say; and afterward shall your hands be strengthened to go down into the camp. Then went he down with [[people/Purah|Purah]] his servant to the outermost part of the armed men who were in the camp. ^11

The Midianites and the Amalekites and all the children of the east lay along in the valley like locusts for multitude; and their camels were without number, as the sand which is on the seashore for multitude. ^12

When [[people/Gideon|Gideon]] had come, behold, there was a man telling a dream to his fellow; and he said, Behold, I dreamed a dream; and behold, a cake of barley bread tumbled into the camp of Midian, and came to the tent, and struck it so that it fell, and turned it upside down, so that the tent lay flat. ^13

His fellow answered, This is nothing else save the sword of [[people/Gideon|Gideon]] the son of [[people/Joash|Joash]], a man of Israel:  into his hand [[people/YHVH|God]] has delivered Midian, and all the army. ^14

It was so, when [[people/Gideon|Gideon]] heard the telling of the dream, and the interpretation of it, that he worshiped; and he returned into the camp of Israel, and said, Arise; for Yahweh has delivered into your hand the army of Midian. ^15

He divided the three hundred men into three companies, and he put into the hands of all of them trumpets, and empty pitchers, with torches within the pitchers. ^16

He said to them, Look on me, and do likewise:  and behold, when I come to the outermost part of the camp, it shall be that, as I do, so shall you do. ^17

When I blow the trumpet, I and all who are with me, then blow you the trumpets also on every side of all the camp, and say, For Yahweh and for [[people/Gideon|Gideon]]. ^18

So [[people/Gideon|Gideon]], and the hundred men who were with him, came to the outermost part of the camp in the beginning of the middle watch, when they had but newly set the watch: and they blew the trumpets, and broke in pieces the pitchers that were in their hands. ^19

The three companies blew the trumpets, and broke the pitchers, and held the torches in their left hands, and the trumpets in their right hands with which to blow; and they cried, The sword of Yahweh and of [[people/Gideon|Gideon]]. ^20

They stood every man in his place round about the camp; and all the army ran; and they shouted, and put [them] to flight. ^21

They blew the three hundred trumpets, and Yahweh set every man's sword against his fellow, and against all the army; and the army fled as far as Beth Shittah toward Zererah, as far as the border of Abel Meholah, by Tabbath. ^22

The men of Israel were gathered together out of Naphtali, and out of Asher, and out of all Manasseh, and pursued after Midian. ^23

[[people/Gideon|Gideon]] sent messengers throughout all the hill country of Ephraim, saying, Come down against Midian, and take before them the waters, as far as Beth Barah, even the Jordan. So all the men of Ephraim were gathered together, and took the waters as far as Beth Barah, even the Jordan. ^24

They took the two princes of Midian, [[people/Oreb|Oreb]] and [[people/Zeeb|Zeeb]]; and they killed Oreb at the rock of Oreb, and Zeeb they killed at the winepress of Zeeb, and pursued Midian: and they brought the heads of Oreb and Zeeb to [[people/Gideon|Gideon]] beyond the Jordan. ^25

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