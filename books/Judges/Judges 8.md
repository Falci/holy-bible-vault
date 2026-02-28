---
type: chapter
book: Judges 
book_id: 7 
chapter: 8
verses: 35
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
## Chapter 8
The men of Ephraim said to him, Why have you served us thus, that you didn't call us, when you went to fight with Midian?  They did chide with him sharply. ^1

He said to them, What have I now done in comparison with you? Isn't the gleaning of the grapes of Ephraim better than the vintage of [[people/Iezer|Abiezer]]? ^2

[[people/YHVH|God]] has delivered into your hand the princes of Midian, [[people/Oreb|Oreb]] and [[people/Zeeb|Zeeb]]:  and what was I able to do in comparison with you? Then their anger was abated toward him, when he had said that. ^3

[[people/Gideon|Gideon]] came to the Jordan, [and] passed over, he, and the three hundred men who were with him, faint, yet pursuing. ^4

He said to the men of Succoth, Please give loaves of bread to the people who follow me; for they are faint, and I am pursuing after [[people/Zebah|Zebah]] and [[people/Zalmunna|Zalmunna]], the kings of Midian. ^5

The princes of Succoth said, Are the hands of [[people/Zebah|Zebah]] and [[people/Zalmunna|Zalmunna]] now in your hand, that we should give bread to your army? ^6

[[people/Gideon|Gideon]] said, Therefore when Yahweh has delivered [[people/Zebah|Zebah]] and [[people/Zalmunna|Zalmunna]] into my hand, then I will tear your flesh with the thorns of the wilderness and with briers. ^7

He went up there to Penuel, and spoke to them in like manner; and the men of Penuel answered him as the men of Succoth had answered. ^8

He spoke also to the men of Penuel, saying, When I come again in peace, I will break down this tower. ^9

Now [[people/Zebah|Zebah]] and [[people/Zalmunna|Zalmunna]] were in Karkor, and their armies with them, about fifteen thousand men, all who were left of all the army of the children of the east; for there fell one hundred twenty thousand men who drew sword. ^10

[[people/Gideon|Gideon]] went up by the way of those who lived in tents on the east of Nobah and Jogbehah, and struck the army; for the army was secure. ^11

[[people/Zebah|Zebah]] and [[people/Zalmunna|Zalmunna]] fled; and he pursued after them; and he took the two kings of Midian, Zebah and Zalmunna, and confused all the army. ^12

[[people/Gideon|Gideon]] the son of [[people/Joash|Joash]] returned from the battle from the ascent of Heres. ^13

He caught a young man of the men of Succoth, and inquired of him: and he described for him the princes of Succoth, and the elders of it, seventy-seven men. ^14

He came to the men of Succoth, and said, See [[people/Zebah|Zebah]] and [[people/Zalmunna|Zalmunna]], concerning whom you did taunt me, saying, Are the hands of Zebah and Zalmunna now in your hand, that we should give bread to your men who are weary? ^15

He took the elders of the city, and thorns of the wilderness and briers, and with them he taught the men of Succoth. ^16

He broke down the tower of Penuel, and killed the men of the city. ^17

Then said he to [[people/Zebah|Zebah]] and [[people/Zalmunna|Zalmunna]], What manner of men were they whom you killed at Tabor?  They answered, As you are, so were they; each one resembled the children of a king. ^18

He said, They were my brothers, the sons of my mother: as Yahweh lives, if you had saved them alive, I would not kill you. ^19

He said to [[people/Jether|Jether]] his firstborn, Up, and kill them. But the youth didn't draw his sword; for he feared, because he was yet a youth. ^20

Then [[people/Zebah|Zebah]] and [[people/Zalmunna|Zalmunna]] said, Rise you, and fall on us; for as the man is, so is his strength.  [[people/Gideon|Gideon]] arose, and killed Zebah and Zalmunna, and took the crescents that were on their camels' necks. ^21

Then the men of Israel said to [[people/Gideon|Gideon]], Rule you over us, both you, and your son, and your son's son also; for you have saved us out of the hand of Midian. ^22

[[people/Gideon|Gideon]] said to them, I will not rule over you, neither shall my son rule over you:  Yahweh shall rule over you. ^23

[[people/Gideon|Gideon]] said to them, I would make a request of you, that you would give me every man the earrings of his spoil. (For they had golden earrings, because they were Ishmaelites.) ^24

They answered, We will willingly give them.  They spread a garment, and did cast therein every man the earrings of his spoil. ^25

The weight of the golden earrings that he requested was one thousand and seven hundred [shekels] of gold, besides the crescents, and the pendants, and the purple clothing that was on the kings of Midian, and besides the chains that were about their camels' necks. ^26

[[people/Gideon|Gideon]] made an ephod of it, and put it in his city, even in Ophrah: and all Israel played the prostitute after it there; and it became a snare to Gideon, and to his house. ^27

So Midian was subdued before the children of [[people/Jacob|Israel]], and they lifted up their heads no more.  The land had rest forty years in the days of [[people/Gideon|Gideon]]. ^28

[[people/Gideon|Jerubbaal]] the son of [[people/Joash|Joash]] went and lived in his own house. ^29

[[people/Gideon|Gideon]] had seventy sons conceived from his body; for he had many wives. ^30

His concubine who was in Shechem, she also bore him a son, and he named him [[people/Abimelech_2|Abimelech]]. ^31

[[people/Gideon|Gideon]] the son of [[people/Joash|Joash]] died in a good old age, and was buried in the tomb of Joash his father, in Ophrah of the Abiezrites. ^32

It happened, as soon as [[people/Gideon|Gideon]] was dead, that the children of [[people/Jacob|Israel]] turned again, and played the prostitute after the Baals, and made Baal Berith their god. ^33

The children of [[people/Jacob|Israel]] didn't remember Yahweh their God, who had delivered them out of the hand of all their enemies on every side; ^34

neither shown they kindness to the house of [[people/Gideon|Jerubbaal]], [who is] [[people/Gideon|Gideon]], according to all the goodness which he had shown to Israel. ^35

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