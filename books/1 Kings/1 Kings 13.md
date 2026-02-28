---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 13
verses: 34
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
## Chapter 13
Behold, there came a man of [[people/YHVH|God]] out of Judah by the word of Yahweh to Beth El:  and [[people/Jeroboam|Jeroboam]] was standing by the altar to burn incense. ^1

He cried against the altar by the word of Yahweh, and said, altar, altar, thus says Yahweh:  Behold, a son shall be born to the house of [[people/David|David]], [[people/Josiah|Josiah]] by name; and on you shall he sacrifice the priests of the high places who burn incense on you, and men's bones shall they burn on you. ^2

He gave a sign the same day, saying, This is the sign which Yahweh has spoken:  Behold, the altar shall be torn, and the ashes that are on it shall be poured out. ^3

It happened, when the king heard the saying of the man of [[people/YHVH|God]], which he cried against the altar in Bethel, that [[people/Jeroboam|Jeroboam]] put forth his hand from the altar, saying, Lay hold on him. His hand, which he put forth against him, dried up, so that he could not draw it back again to him. ^4

The altar also was torn, and the ashes poured out from the altar, according to the sign which the man of [[people/YHVH|God]] had given by the word of Yahweh. ^5

The king answered the man of [[people/YHVH|God]], Entreat now the favor of Yahweh your God, and pray for me, that my hand may be restored me again. The man of God entreated Yahweh, and the king's hand was restored him again, and became as it was before. ^6

The king said to the man of [[people/YHVH|God]], Come home with me, and refresh yourself, and I will give you a reward. ^7

The man of [[people/YHVH|God]] said to the king, If you will give me half your house, I will not go in with you, neither will I eat bread nor drink water in this place; ^8

for so was it charged me by the word of Yahweh, saying, You shall eat no bread, nor drink water, neither return by the way that you came. ^9

So he went another way, and didn't return by the way that he came to Bethel. ^10

Now there lived an old prophet in Bethel; and one of his sons came and told him all the works that the man of [[people/YHVH|God]] had done that day in Bethel:  the words which he had spoken to the king, them also they told to their father. ^11

Their father said to them, Which way did he go? Now his sons had seen which way the man of [[people/YHVH|God]] went, who came from Judah. ^12

He said to his sons, Saddle me the donkey.  So they saddled him the donkey; and he rode thereon. ^13

He went after the man of [[people/YHVH|God]], and found him sitting under an oak; and he said to him, Are you the man of God who came from Judah?  He said, I am. ^14

Then he said to him, Come home with me, and eat bread. ^15

He said, I may not return with you, nor go in with you; neither will I eat bread nor drink water with you in this place: ^16

for it was said to me by the word of Yahweh, You shall eat no bread nor drink water there, nor turn again to go by the way that you came. ^17

He said to him, I also am a prophet as you are; and an angel spoke to me by the word of Yahweh, saying, Bring him back with you into your house, that he may eat bread and drink water. [But] he lied to him. ^18

So he went back with him, and ate bread in his house, and drank water. ^19

It happened, as they sat at the table, that the word of Yahweh came to the prophet who brought him back; ^20

and he cried to the man of [[people/YHVH|God]] who came from Judah, saying, Thus says Yahweh, Because you have been disobedient to the mouth of Yahweh, and have not kept the commandment which Yahweh your God commanded you, ^21

but came back, and have eaten bread and drunk water in the place of which he said to you, Eat no bread, and drink no water; your body shall not come to the tomb of your fathers. ^22

It happened, after he had eaten bread, and after he had drunk, that he saddled for him the donkey, [to wit], for the prophet whom he had brought back. ^23

When he was gone, a lion met him by the way, and killed him: and his body was cast in the way, and the donkey stood by it; the lion also stood by the body. ^24

Behold, men passed by, and saw the body cast in the way, and the lion standing by the body; and they came and told it in the city where the old prophet lived. ^25

When the prophet who brought him back from the way heard of it, he said, It is the man of [[people/YHVH|God]], who was disobedient to the mouth of Yahweh:  therefore Yahweh has delivered him to the lion, which has torn him, and slain him, according to the word of Yahweh, which he spoke to him. ^26

He spoke to his sons, saying, Saddle me the donkey. They saddled it. ^27

He went and found his body cast in the way, and the donkey and the lion standing by the body:  the lion had not eaten the body, nor torn the donkey. ^28

The prophet took up the body of the man of [[people/YHVH|God]], and laid it on the donkey, and brought it back; and he came to the city of the old prophet, to mourn, and to bury him. ^29

He laid his body in his own grave; and they mourned over him, [saying], Alas, my brother! ^30

It happened, after he had buried him, that he spoke to his sons, saying, When I am dead, then bury me in the tomb in which the man of [[people/YHVH|God]] is buried; lay my bones beside his bones. ^31

For the saying which he cried by the word of Yahweh against the altar in Bethel, and against all the houses of the high places which are in the cities of Samaria, shall surely happen. ^32

After this thing [[people/Jeroboam|Jeroboam]] didn't return from his evil way, but made again from among all the people priests of the high places: whoever would, he consecrated him, that there might be priests of the high places. ^33

This thing became sin to the house of [[people/Jeroboam|Jeroboam]], even to cut it off, and to destroy it from off the surface of the earth. ^34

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