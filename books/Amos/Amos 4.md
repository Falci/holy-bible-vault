---
type: chapter
book: Amos 
book_id: 30 
chapter: 4
verses: 13
---
# Amos 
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
## Chapter 4
Listen to this word, you cows of Bashan, who are on the mountain of Samaria, who oppress the poor, who crush the needy, who tell their husbands, "Bring us drinks!" ^1

The Lord Yahweh has sworn by his holiness that behold, "The days shall come on you that they will take you away with hooks, and the last of you with fish hooks. ^2

You will go out at the breaks in the wall, everyone straight before her; and you will cast yourselves into Harmon," says Yahweh. ^3

"Go to Bethel, and sin; to Gilgal, and sin more.  Bring your sacrifices every morning, your tithes every three days, ^4

offer a sacrifice of thanksgiving of that which is leavened, and proclaim free will offerings and brag about them: for this pleases you, you children of [[people/Jacob|Israel]]," says the Lord Yahweh. ^5

"I also have given you cleanness of teeth in all your cities, and lack of bread in every town; yet you haven't returned to me," says Yahweh. ^6

"I also have withheld the rain from you, when there were yet three months to the harvest; and I caused it to rain on one city, and caused it not to rain on another city.  One place was rained on, and the piece where it didn't rain withered. ^7

So two or three cities staggered to one city to drink water, and were not satisfied:  yet you haven't returned to me," says Yahweh. ^8

"I struck you with blight and mildew many times in your gardens and your vineyards; and your fig trees and your olive trees have the swarming locust devoured:  yet you haven't returned to me," says Yahweh. ^9

"I sent plagues among you like I did Egypt.  I have slain your young men with the sword, and have carried away your horses; and I filled your nostrils with the stench of your camp, yet you haven't returned to me," says Yahweh. ^10

"I have overthrown some of you, as when [[people/YHVH|God]] overthrew Sodom and Gomorrah, and you were like a burning stick plucked out of the fire; yet you haven't returned to me," says Yahweh. ^11

"Therefore thus will I do to you, Israel; because I will do this to you, prepare to meet your [[people/YHVH|God]], Israel. ^12

For, behold, he who forms the mountains, and creates the wind, and declares to man what is his thought; who makes the morning darkness, and treads on the high places of the Earth:  Yahweh, the God of Armies, is his name." ^13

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