---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 7
verses: 20
---
# 2 Kings 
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
[[people/Elisha|Elisha]] said, Hear you the word of Yahweh:  thus says Yahweh, Tomorrow about this time shall a measure of fine flour be [sold] for a shekel, and two measures of barley for a shekel, in the gate of Samaria. ^1

Then the captain on whose hand the king leaned answered the [[people/Elisha|man of God]], and said, Behold, if Yahweh should make windows in heaven, might this thing be?  He said, Behold, you shall see it with your eyes, but shall not eat of it. ^2

Now there were four leprous men at the entrance of the gate: and they said one to another, Why sit we here until we die? ^3

If we say, We will enter into the city, then the famine is in the city, and we shall die there; and if we sit still here, we die also.  Now therefore come, and let us fall to the army of the Syrians:  if they save us alive, we shall live; and if they kill us, we shall but die. ^4

They rose up in the twilight, to go to the camp of the Syrians; and when they were come to the outermost part of the camp of the Syrians, behold, there was no man there. ^5

For the [[people/YHVH|Lord]] had made the army of the Syrians to hear a noise of chariots, and a noise of horses, even the noise of a great army: and they said one to another, Behold, the king of Israel has hired against us the kings of the Hittites, and the kings of the Egyptians, to come on us. ^6

Therefore they arose and fled in the twilight, and left their tents, and their horses, and their donkeys, even the camp as it was, and fled for their life. ^7

When these lepers came to the outermost part of the camp, they went into one tent, and ate and drink, and carried there silver, and gold, and clothing, and went and hid it; and they came back, and entered into another tent, and carried there also, and went and hid it. ^8

Then they said one to another, We aren't doing right. This day is a day of good news, and we hold our peace: if we wait until the morning light, punishment will overtake us; now therefore come, let us go and tell the king's household. ^9

So they came and called to the porter of the city; and they told them, saying, We came to the camp of the Syrians, and, behold, there was no man there, neither voice of man, but the horses tied, and the donkeys tied, and the tents as they were. ^10

He called the porters; and they told it to the king's household within. ^11

The king arose in the night, and said to his servants, I will now show you what the Syrians have done to us. They know that we are hungry; therefore are they gone out of the camp to hide themselves in the field, saying, When they come out of the city, we shall take them alive, and get into the city. ^12

One of his servants answered, Please let some take five of the horses that remain, which are left in the city (behold, they are as all the multitude of Israel who are left in it; behold, they are as all the multitude of Israel who are consumed); and let us send and see. ^13

They took therefore two chariots with horses; and the king sent after the army of the Syrians, saying, Go and see. ^14

They went after them to the Jordan:  and behold, all the way was full of garments and vessels, which the Syrians had cast away in their haste.  The messengers returned, and told the king. ^15

The people went out, and plundered the camp of the Syrians. So a measure of fine flour was [sold] for a shekel, and two measures of barley for a shekel, according to the word of Yahweh. ^16

The king appointed the captain on whose hand he leaned to have the charge of the gate:  and the people trod on him in the gate, and he died as the [[people/Elisha|man of God]] had said, who spoke when the king came down to him. ^17

It happened, as the [[people/Elisha|man of God]] had spoken to the king, saying, Two measures of barley for a shekel, and a measure of fine flour for a shekel, shall be tomorrow about this time in the gate of Samaria; ^18

and that captain answered the [[people/Elisha|man of God]], and said, Now, behold, if Yahweh should make windows in heaven, might such a thing be? and he said, Behold, you shall see it with your eyes, but shall not eat of it: ^19

it happened even so to him; for the people trod on him in the gate, and he died. ^20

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