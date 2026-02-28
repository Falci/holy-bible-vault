---
type: chapter
book: Judges 
book_id: 7 
chapter: 4
verses: 24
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
## Chapter 4
The children of [[people/Jacob|Israel]] again did that which was evil in the sight of Yahweh, when [[people/Ehud|Ehud]] was dead. ^1

Yahweh sold them into the hand of [[people/Jabin|Jabin]] king of Canaan, who reigned in Hazor; the captain of whose army was [[people/Sisera|Sisera]], who lived in Harosheth of the Gentiles. ^2

The children of [[people/Jacob|Israel]] cried to Yahweh:  for he had nine hundred chariots of iron; and twenty years he mightily oppressed the children of Israel. ^3

Now [[people/Deborah_2|Deborah]], a prophetess, the wife of [[people/Lappidoth|Lappidoth]], she judged Israel at that time. ^4

She lived under the palm tree of [[people/Deborah_2|Deborah]] between Ramah and Bethel in the hill country of Ephraim:  and the children of [[people/Jacob|Israel]] came up to her for judgment. ^5

She sent and called [[people/Barak|Barak]] the son of [[people/Abinoam|Abinoam]] out of Kedesh [[people/Naphtali|Naphtali]], and said to him, Hasn't Yahweh, the God of Israel, commanded, [saying], Go and draw to Mount Tabor, and take with you ten thousand men of the children of Naphtali and of the children of [[people/Zebulun|Zebulun]]? ^6

I will draw to you, to the river Kishon, [[people/Sisera|Sisera]], the captain of [[people/Jabin|Jabin]]'s army, with his chariots and his multitude; and I will deliver him into your hand. ^7

[[people/Barak|Barak]] said to her, If you will go with me, then I will go; but if you will not go with me, I will not go. ^8

She said, I will surely go with you:  notwithstanding, the journey that you take shall not be for your honor; for Yahweh will sell [[people/Sisera|Sisera]] into the hand of a woman.  [[people/Deborah_2|Deborah]] arose, and went with [[people/Barak|Barak]] to Kedesh. ^9

[[people/Barak|Barak]] called Zebulun and Naphtali together to Kedesh; and there went up ten thousand men at his feet: and [[people/Deborah_2|Deborah]] went up with him. ^10

Now [[people/Heber_2|Heber]] the Kenite had separated himself from the Kenites, even from the children of [[people/Reuel_2|Hobab]] the brother-in-law of [[people/Moses|Moses]], and had pitched his tent as far as the oak in Zaanannim, which is by Kedesh. ^11

They told [[people/Sisera|Sisera]] that [[people/Barak|Barak]] the son of [[people/Abinoam|Abinoam]] was gone up to Mount Tabor. ^12

[[people/Sisera|Sisera]] gathered together all his chariots, even nine hundred chariots of iron, and all the people who were with him, from Harosheth of the Gentiles, to the river Kishon. ^13

[[people/Deborah_2|Deborah]] said to [[people/Barak|Barak]], Up; for this is the day in which Yahweh has delivered [[people/Sisera|Sisera]] into your hand; hasn't Yahweh gone out before you? So Barak went down from Mount Tabor, and ten thousand men after him. ^14

Yahweh confused [[people/Sisera|Sisera]], and all his chariots, and all his army, with the edge of the sword before [[people/Barak|Barak]]; and Sisera alighted from his chariot, and fled away on his feet. ^15

But [[people/Barak|Barak]] pursued after the chariots, and after the army, to Harosheth of the Gentiles:  and all the army of [[people/Sisera|Sisera]] fell by the edge of the sword; there was not a man left. ^16

However [[people/Sisera|Sisera]] fled away on his feet to the tent of [[people/Jael|Jael]] the wife of [[people/Heber_2|Heber]] the Kenite; for there was peace between [[people/Jabin|Jabin]] the king of Hazor and the house of Heber the Kenite. ^17

[[people/Jael|Jael]] went out to meet [[people/Sisera|Sisera]], and said to him, Turn in, my lord, turn in to me; don't be afraid.  He came in to her into the tent, and she covered him with a rug. ^18

He said to her, Please give me a little water to drink; for I am thirsty.  She opened a bottle of milk, and gave him drink, and covered him. ^19

He said to her, Stand in the door of the tent, and it shall be, when any man does come and inquire of you, and say, Is there any man here? that you shall say, No. ^20

Then [[people/Jael|Jael]] [[people/Heber_2|Heber]]'s wife took a tent peg, and took a hammer in her hand, and went softly to him, and struck the pin into his temples, and it pierced through into the ground; for he was in a deep sleep; so he swooned and died. ^21

Behold, as [[people/Barak|Barak]] pursued [[people/Sisera|Sisera]], [[people/Jael|Jael]] came out to meet him, and said to him, Come, and I will show you the man whom you seek. He came to her; and behold, Sisera lay dead, and the tent peg was in his temples. ^22

So [[people/YHVH|God]] subdued on that day [[people/Jabin|Jabin]] the king of Canaan before the children of [[people/Jacob|Israel]]. ^23

The hand of the children of [[people/Jacob|Israel]] prevailed more and more against [[people/Jabin|Jabin]] the king of Canaan, until they had destroyed Jabin king of Canaan. ^24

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