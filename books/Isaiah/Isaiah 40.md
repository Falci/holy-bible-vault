---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 40
verses: 31
---
# Isaiah 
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
## Chapter 40
"Comfort, comfort my people," says your [[people/YHVH|God]]. ^1

"Speak comfortably to Jerusalem; and call out to her that her warfare is accomplished, that her iniquity is pardoned, that she has received of Yahweh's hand double for all her sins." ^2

The voice of one who calls out, "Prepare the way of Yahweh in the wilderness!  Make a level highway in the desert for our [[people/YHVH|God]]. ^3

Every valley shall be exalted, and every mountain and hill shall be made low.  The uneven shall be made level, and the rough places a plain. ^4

The glory of Yahweh shall be revealed, and all flesh shall see it together; for the mouth of Yahweh has spoken it." ^5

The voice of one saying, "Cry!"  One said, "What shall I cry?" "All flesh is like grass, and all its glory is like the flower of the field. ^6

The grass withers, the flower fades, because Yahweh's breath blows on it.  Surely the people are like grass. ^7

The grass withers, the flower fades; but the word of our [[people/YHVH|God]] stands forever." ^8

You who tell good news to Zion, go up on a high mountain. You who tell good news to Jerusalem, lift up your voice with strength.  Lift it up.  Don't be afraid. Say to the cities of Judah, "Behold, your [[people/YHVH|God]]!" ^9

Behold, the Lord Yahweh will come as a mighty one, and his arm will rule for him.  Behold, his reward is with him, and his recompense before him. ^10

He will feed his flock like a shepherd.  He will gather the lambs in his arm, and carry them in his bosom. He will gently lead those who have their young. ^11

Who has measured the waters in the hollow of his hand, and marked off the sky with his span, and calculated the dust of the earth in a measure, and weighed the mountains in scales, and the hills in a balance? ^12

Who has directed the Spirit of Yahweh, or has taught him as his counselor? ^13

Who did he take counsel with, and who instructed him, and taught him in the path of justice, and taught him knowledge, and showed him the way of understanding? ^14

Behold, the nations are like a drop in a bucket, and are regarded as a speck of dust on a balance.  Behold, he lifts up the islands like a very little thing. ^15

Lebanon is not sufficient to burn, nor its animals sufficient for a burnt offering. ^16

All the nations are like nothing before him.  They are regarded by him as less than nothing, and vanity. ^17

To whom then will you liken [[people/YHVH|God]]?  Or what likeness will you compare to him? ^18

A workman has cast an image, and the goldsmith overlays it with gold, and casts silver chains for it. ^19

He who is too impoverished for such an offering chooses a tree that will not rot.  He seeks a skillful workman to set up an engraved image for him that will not be moved. ^20

Haven't you known?  Haven't you heard, yet?  Haven't you been told from the beginning?  Haven't you understood from the foundations of the earth? ^21

It is he who sits above the circle of the earth, and its inhabitants are like grasshoppers; who stretches out the heavens like a curtain, and spreads them out like a tent to dwell in; ^22

who brings princes to nothing; who makes the judges of the earth like meaningless. ^23

They are planted scarcely.  They are sown scarcely. Their stock has scarcely taken root in the ground. He merely blows on them, and they wither, and the whirlwind takes them away as stubble. ^24

"To whom then will you liken me?  Who is my equal?" says the [[people/YHVH|Holy One]]. ^25

Lift up your eyes on high, and see who has created these, who brings out their army by number.  He calls them all by name. by the greatness of his might, and because he is strong in power, Not one is lacking. ^26

Why do you say, [[people/Jacob|Jacob]], and speak, [[people/Jacob|Israel]], "My way is hidden from Yahweh, and the justice due me is disregarded by my [[people/YHVH|God]]?" ^27

Haven't you known?  Haven't you heard?  The everlasting God, Yahweh, The [[people/YHVH|Creator]] of the ends of the earth, doesn't faint. He isn't weary.  His understanding is unsearchable. ^28

He gives power to the weak.  He increases the strength of him who has no might. ^29

Even the youths faint and get weary, and the young men utterly fall; ^30

But those who wait for Yahweh will renew their strength. They will mount up with wings like eagles.  They will run, and not be weary.  They will walk, and not faint. ^31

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