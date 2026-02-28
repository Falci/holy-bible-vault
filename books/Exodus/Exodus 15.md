---
type: chapter
book: Exodus 
book_id: 2 
chapter: 15
verses: 27
---
# Exodus 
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
## Chapter 15
Then [[people/Moses|Moses]] and the children of [[people/Jacob|Israel]] sang this song to Yahweh, and said, "I will sing to Yahweh, for he has triumphed gloriously. The horse and his rider he has thrown into the sea. ^1

Yah is my strength and song.  He has become my salvation. This is my [[people/YHVH|God]], and I will praise him; my father's God, and I will exalt him. ^2

Yahweh is a man of war.  Yahweh is his name. ^3

He has cast [[people/Pharaoh_4|Pharaoh]]'s chariots and his army into the sea. His chosen captains are sunk in the Red Sea{or, Sea of Reeds}. ^4

The deeps cover them.  They went down into the depths like a stone. ^5

Your right hand, Yahweh, is glorious in power. Your right hand, Yahweh, dashes the enemy in pieces. ^6

In the greatness of your excellency, you overthrow those who rise up against you.  You send forth your wrath. It consumes them as stubble. ^7

With the blast of your nostrils, the waters were piled up. The floods stood upright as a heap.  The deeps were congealed in the heart of the sea. ^8

The enemy said, 'I will pursue.  I will overtake. I will divide the spoil.  My desire shall be satisfied on them. I will draw my sword, my hand shall destroy them.' ^9

You blew with your wind.  The sea covered them. They sank like lead in the mighty waters. ^10

Who is like you, Yahweh, among the gods?  Who is like you, glorious in holiness, fearful in praises, doing wonders? ^11

You stretched out your right hand.  The earth swallowed them. ^12

"You, in your loving kindness, have led the people that you have redeemed.  You have guided them in your strength to your holy habitation. ^13

The peoples have heard.  They tremble.  Pangs have taken hold on the inhabitants of Philistia. ^14

Then the chiefs of Edom were dismayed.  Trembling takes hold of the mighty men of Moab.  All the inhabitants of Canaan are melted away. ^15

Terror and dread falls on them.  By the greatness of your arm they are as still as a stone--until your people pass over, Yahweh, until the people pass over who you have purchased. ^16

You shall bring them in, and plant them in the mountain of your inheritance, the place, Yahweh, which you have made for yourself to dwell in; the sanctuary, Lord, which your hands have established. ^17

Yahweh shall reign forever and ever." ^18

For the horses of [[people/Pharaoh_4|Pharaoh]] went in with his chariots and with his horsemen into the sea, and Yahweh brought back the waters of the sea on them; but the children of [[people/Jacob|Israel]] walked on dry land in the midst of the sea. ^19

[[people/Miriam|Miriam]] the prophetess, the sister of [[people/Aaron|Aaron]], took a tambourine in her hand; and all the women went out after her with tambourines and with dances. ^20

[[people/Miriam|Miriam]] answered them, "Sing to Yahweh, for he has triumphed gloriously.  The horse and his rider he has thrown into the sea." ^21

[[people/Moses|Moses]] led Israel onward from the Red Sea{or, Sea of Reeds}, and they went out into the wilderness of Shur; and they went three days in the wilderness, and found no water. ^22

When they came to Marah, they couldn't drink from the waters of Marah, for they were bitter.  Therefore the name of it was called Marah.{Marah means bitter.} ^23

The people murmured against [[people/Moses|Moses]], saying, "What shall we drink?" ^24

Then he cried to Yahweh.  Yahweh showed him a tree, and he threw it into the waters, and the waters were made sweet. There he made a statute and an ordinance for them, and there he tested them; ^25

and he said, "If you will diligently listen to the voice of Yahweh your God, and will do that which is right in his eyes, and will pay attention to his commandments, and keep all his statutes, I will put none of the diseases on you, which I have put on the Egyptians; for I am Yahweh who heals you." ^26

They came to Elim, where there were twelve springs of water, and seventy palm trees:  and they encamped there by the waters. ^27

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