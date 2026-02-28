---
type: chapter
book: Judges 
book_id: 7 
chapter: 13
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
## Chapter 13
The children of Israel again did that which was evil in the sight of Yahweh; and Yahweh delivered them into the hand of the Philistines forty years. ^1

There was a certain man of Zorah, of the family of the Danites, whose name was [[people/Manoah|Manoah]]; and his wife was barren, and didn't bear. ^2

The angel of Yahweh appeared to the woman, and said to her, See now, you are barren, and don't bear; but you shall conceive, and bear a son. ^3

Now therefore please beware and drink no wine nor strong drink, and don't eat any unclean thing: ^4

for, behold, you shall conceive, and bear a son; and no razor shall come on his head; for the child shall be a Nazirite to [[people/YHVH|God]] from the womb:  and he shall begin to save Israel out of the hand of the Philistines. ^5

Then the woman came and told her husband, saying, A man of [[people/YHVH|God]] came to me, and his face was like the face of [[people/the angel of the LORD|the angel of God]], very awesome; and I didn't ask him whence he was, neither did he tell me his name: ^6

but he said to me, Behold, you shall conceive, and bear a son; and now drink no wine nor strong drink, and eat not any unclean thing; for the child shall be a Nazirite to [[people/YHVH|God]] from the womb to the day of his death. ^7

Then [[people/Manoah|Manoah]] entreated Yahweh, and said, Oh, [[people/YHVH|Lord]], please let the man of [[people/YHVH|God]] whom you did send come again to us, and teach us what we shall do to the child who shall be born. ^8

[[people/YHVH|God]] listened to the voice of [[people/Manoah|Manoah]]; and [[people/the angel of the LORD|the angel of God]] came again to the woman as she sat in the field: but Manoah, her husband, wasn't with her. ^9

The woman made haste, and ran, and told her husband, and said to him, Behold, the man has appeared to me, who came to me the [other] day. ^10

[[people/Manoah|Manoah]] arose, and went after his wife, and came to the man, and said to him, Are you the man who spoke to the woman? He said, I am. ^11

[[people/Manoah|Manoah]] said, Now let your words happen:  what shall be the ordering of the child, and [how] shall we do to him? ^12

The angel of Yahweh said to [[people/Manoah|Manoah]], Of all that I said to the woman let her beware. ^13

She may not eat of anything that comes of the vine, neither let her drink wine or strong drink, nor eat any unclean thing; all that I commanded her let her observe. ^14

[[people/Manoah|Manoah]] said to the angel of Yahweh, I pray you, let us detain you, that we may make ready a kid for you. ^15

The angel of Yahweh said to [[people/Manoah|Manoah]], Though you detain me, I won't eat of your bread; and if you will make ready a burnt offering, you must offer it to Yahweh. For Manoah didn't know that he was the angel of Yahweh. ^16

[[people/Manoah|Manoah]] said to the angel of Yahweh, What is your name, that when your words happen, we may honor you? ^17

The angel of Yahweh said to him, Why do you ask after my name, seeing it is wonderful? ^18

So [[people/Manoah|Manoah]] took the kid with the meal offering, and offered it on the rock to Yahweh:  and [the angel] did wondrously, and Manoah and his wife looked on. ^19

For it happened, when the flame went up toward the sky from off the altar, that the angel of Yahweh ascended in the flame of the altar:  and [[people/Manoah|Manoah]] and his wife looked on; and they fell on their faces to the ground. ^20

But the angel of Yahweh did no more appear to [[people/Manoah|Manoah]] or to his wife. Then Manoah knew that he was the angel of Yahweh. ^21

[[people/Manoah|Manoah]] said to his wife, We shall surely die, because we have seen [[people/YHVH|God]]. ^22

But his wife said to him, If Yahweh were pleased to kill us, he wouldn't have received a burnt offering and a meal offering at our hand, neither would he have shown us all these things, nor would at this time have told such things as these. ^23

The woman bore a son, and named him [[people/Samson|Samson]]:  and the child grew, and Yahweh blessed him. ^24

The Spirit of Yahweh began to move him in Mahaneh Dan, between Zorah and Eshtaol. ^25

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