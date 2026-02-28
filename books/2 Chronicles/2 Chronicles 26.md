---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 26
verses: 23
---
# 2 Chronicles 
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
## Chapter 26
All the people of Judah took [[people/Azariah_3|Uzziah]], who was sixteen years old, and made him king in the room of his father [[people/Amaziah|Amaziah]]. ^1

He built Eloth, and restored it to Judah, after that the king slept with his fathers. ^2

Sixteen years old was [[people/Azariah_3|Uzziah]] when he began to reign; and he reigned fifty-two years in Jerusalem:  and his mother's name was [[people/Jecoliah|Jechiliah]], of Jerusalem. ^3

He did that which was right in the eyes of Yahweh, according to all that his father [[people/Amaziah|Amaziah]] had done. ^4

He set himself to seek [[people/YHVH|God]] in the days of [[people/Zechariah_13|Zechariah]], who had understanding in the vision of God:  and as long as he sought Yahweh, God made him to prosper. ^5

He went forth and warred against the Philistines, and broke down the wall of Gath, and the wall of Jabneh, and the wall of Ashdod; and he built cities in [the country of] Ashdod, and among the Philistines. ^6

[[people/YHVH|God]] helped him against the Philistines, and against the Arabians who lived in Gur Baal, and the Meunim. ^7

The Ammonites gave tribute to [[people/Azariah_3|Uzziah]]:  and his name spread abroad even to the entrance of Egypt; for he grew exceeding strong. ^8

Moreover [[people/Azariah_3|Uzziah]] built towers in Jerusalem at the corner gate, and at the valley gate, and at the turning [of the wall], and fortified them. ^9

He built towers in the wilderness, and hewed out many cisterns, for he had much livestock; in the lowland also, and in the plain: [and he had] farmers and vineyard keepers in the mountains and in the fruitful fields; for he loved farming. ^10

Moreover [[people/Azariah_3|Uzziah]] had an army of fighting men, who went out to war by bands, according to the number of their reckoning made by [[people/Jeiel_6|Jeiel]] the scribe and [[people/Maaseiah_3|Maaseiah]] the officer, under the hand of [[people/Hananiah_4|Hananiah]], one of the king's captains. ^11

The whole number of the heads of fathers' [houses], even the mighty men of valor, was two thousand and six hundred. ^12

Under their hand was an army, three hundred thousand and seven thousand and five hundred, who made war with mighty power, to help the king against the enemy. ^13

[[people/Azariah_3|Uzziah]] prepared for them, even for all the army, shields, and spears, and helmets, and coats of mail, and bows, and stones for slinging. ^14

He made in Jerusalem engines, invented by skillful men, to be on the towers and on the battlements, with which to shoot arrows and great stones.  His name spread far abroad; for he was marvelously helped, until he was strong. ^15

But when he was strong, his heart was lifted up, so that he did corruptly, and he trespassed against Yahweh his God; for he went into the temple of Yahweh to burn incense on the altar of incense. ^16

[[people/Azariah|Azariah]] the priest went in after him, and with him eighty priests of Yahweh, who were valiant men: ^17

and they withstood [[people/Azariah_3|Uzziah]] the king, and said to him, It pertains not to you, Uzziah, to burn incense to Yahweh, but to the priests the sons of [[people/Aaron|Aaron]], who are consecrated to burn incense: go out of the sanctuary; for you have trespassed; neither shall it be for your honor from Yahweh God. ^18

Then [[people/Azariah_3|Uzziah]] was angry; and he had a censer in his hand to burn incense; and while he was angry with the priests, the leprosy broke forth in his forehead before the priests in the house of Yahweh, beside the altar of incense. ^19

[[people/Azariah|Azariah]] the chief priest, and all the priests, looked on him, and behold, he was leprous in his forehead, and they thrust him out quickly from there; yes, himself hurried also to go out, because Yahweh had struck him. ^20

Uzziah the king was a leper to the day of his death, and lived in a separate house, being a leper; for he was cut off from the house of Yahweh:  and [[people/Jotham_2|Jotham]] his son was over the king's house, judging the people of the land. ^21

Now the rest of the acts of [[people/Azariah_3|Uzziah]], first and last, did [[people/Isaiah|Isaiah]] the prophet, the son of [[people/Amoz|Amoz]], write. ^22

So [[people/Azariah_3|Uzziah]] slept with his fathers; and they buried him with his fathers in the field of burial which belonged to the kings; for they said, He is a leper:  and [[people/Jotham_2|Jotham]] his son reigned in his place. ^23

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