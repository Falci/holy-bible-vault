---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 1
verses: 28
---
# 1 Samuel 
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
## Chapter 1
Now there was a certain man of Ramathaim Zophim, of the hill country of Ephraim, and his name was [[people/Elkanah_2|Elkanah]], the son of [[people/Jeroham|Jeroham]], the son of [[people/Elihu|Elihu]], the son of [[people/Tohu|Tohu]], the son of [[people/Zuph|Zuph]], an Ephraimite: ^1

and he had two wives; the name of the one was [[people/Hannah|Hannah]], and the name of other [[people/Peninnah|Peninnah]]:  and Peninnah had children, but Hannah had no children. ^2

This man went up out of his city from year to year to worship and to sacrifice to Yahweh of Armies in Shiloh.  The two sons of [[people/Eli|Eli]], [[people/Hophni|Hophni]] and [[people/Phinehas_2|Phinehas]], priests to Yahweh, were there. ^3

When the day came that [[people/Elkanah_2|Elkanah]] sacrificed, he gave to [[people/Peninnah|Peninnah]] his wife, and to all her sons and her daughters, portions: ^4

but to [[people/Hannah|Hannah]] he gave a double portion; for he loved Hannah, but Yahweh had shut up her womb. ^5

Her rival provoked her sore, to make her fret, because Yahweh had shut up her womb. ^6

[as] he did so year by year, when she went up to the house of Yahweh, so she provoked her; therefore she wept, and did not eat. ^7

[[people/Elkanah_2|Elkanah]] her husband said to her, [[people/Hannah|Hannah]], why weep you? and why don't you eat? and why is your heart grieved? am I not better to you than ten sons? ^8

So [[people/Hannah|Hannah]] rose up after they had eaten in Shiloh, and after they had drunk.  Now [[people/Eli|Eli]] the priest was sitting on his seat by the doorpost of the temple of Yahweh. ^9

She was in bitterness of soul, and prayed to Yahweh, and wept sore. ^10

She vowed a vow, and said, Yahweh of Armies, if you will indeed look on the affliction of your handmaid, and remember me, and not forget your handmaid, but will give to your handmaid a boy, then I will give him to Yahweh all the days of his life, and there shall no razor come on his head. ^11

It happened, as she continued praying before Yahweh, that [[people/Eli|Eli]] marked her mouth. ^12

Now [[people/Hannah|Hannah]], she spoke in her heart; only her lips moved, but her voice was not heard:  therefore [[people/Eli|Eli]] thought she had been drunken. ^13

[[people/Eli|Eli]] said to her, How long will you be drunken? put away your wine from you. ^14

[[people/Hannah|Hannah]] answered, No, my lord, I am a woman of a sorrowful spirit: I have drunk neither wine nor strong drink, but I poured out my soul before Yahweh. ^15

Don't count your handmaid for a wicked woman; for out of the abundance of my complaint and my provocation have I spoken hitherto. ^16

Then [[people/Eli|Eli]] answered, Go in peace; and the [[people/YHVH|God of Israel]] grant your petition that you have asked of him. ^17

She said, Let your handmaid find favor in your sight. So the woman went her way, and ate; and her facial expression wasn't sad any more. ^18

They rose up in the morning early, and worshiped before Yahweh, and returned, and came to their house to Ramah: and [[people/Elkanah_2|Elkanah]] knew [[people/Hannah|Hannah]] his wife; and Yahweh remembered her. ^19

It happened, when the time was come about, that [[people/Hannah|Hannah]] conceived, and bore a son; and she named him [[people/Samuel_2|Samuel]], [saying], Because I have asked him of Yahweh. ^20

The man [[people/Elkanah_2|Elkanah]], and all his house, went up to offer to Yahweh the yearly sacrifice, and his vow. ^21

But [[people/Hannah|Hannah]] didn't go up; for she said to her husband, [I will not go up] until the child be weaned; and then I will bring him, that he may appear before Yahweh, and there abide forever. ^22

[[people/Elkanah_2|Elkanah]] her husband said to her, Do what seems you good; wait until you have weaned him; only Yahweh establish his word. So the woman waited and nursed her son, until she weaned him. ^23

When she had weaned him, she took him up with her, with three bulls, and one ephah of meal, and a bottle of wine, and brought him to the house of Yahweh in Shiloh: and the child was young. ^24

They killed the bull, and brought the child to [[people/Eli|Eli]]. ^25

She said, Oh, my lord, as your soul lives, my lord, I am the woman who stood by you here, praying to Yahweh. ^26

For this child I prayed; and Yahweh has given me my petition which I asked of him: ^27

therefore also I have granted him to Yahweh; as long as he lives he is granted to Yahweh.  He worshiped Yahweh there. ^28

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