---
type: chapter
book: Exodus 
book_id: 2 
chapter: 3
verses: 22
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
## Chapter 3
Now [[people/Moses|Moses]] was keeping the flock of [[people/Reuel_2|Jethro]], his father-in-law, the priest of Midian, and he led the flock to the back of the wilderness, and came to [[people/YHVH|God]]'s mountain, to Horeb. ^1

The angel of Yahweh appeared to him in a flame of fire out of the midst of a bush.  He looked, and behold, the bush burned with fire, and the bush was not consumed. ^2

[[people/Moses|Moses]] said, "I will turn aside now, and see this great sight, why the bush is not burnt." ^3

When Yahweh saw that he turned aside to see, [[people/YHVH|God]] called to him out of the midst of the bush, and said, "[[people/Moses|Moses]]!  Moses!"  He said, "Here I am." ^4

He said, "Don't come close.  Take your sandals off of your feet, for the place you are standing on is holy ground." ^5

Moreover he said, "I am the [[people/YHVH|God]] of your father, [[people/YHVH|the God of Abraham, the God of Isaac, and the God of Jacob]]." [[people/Moses|Moses]] hid his face; for he was afraid to look at God. ^6

Yahweh said, "I have surely seen the affliction of my people who are in Egypt, and have heard their cry because of their taskmasters, for I know their sorrows. ^7

I have come down to deliver them out of the hand of the Egyptians, and to bring them up out of that land to a good and large land, to a land flowing with milk and honey; to the place of the Canaanite, the Hittite, the Amorite, the Perizzite, the Hivite, and the Jebusite. ^8

Now, behold, the cry of the children of [[people/Jacob|Israel]] has come to me. Moreover I have seen the oppression with which the Egyptians oppress them. ^9

Come now therefore, and I will send you to [[people/Pharaoh_4|Pharaoh]], that you may bring forth my people, the children of [[people/Jacob|Israel]], out of Egypt." ^10

Moses said to God, "Who am I, that I should go to [[people/Pharaoh_4|Pharaoh]], and that I should bring forth the children of [[people/Jacob|Israel]] out of Egypt?" ^11

He said, "Certainly I will be with you.  This will be the token to you, that I have sent you:  when you have brought forth the people out of Egypt, you shall serve [[people/YHVH|God]] on this mountain." ^12

[[people/Moses|Moses]] said to God, "Behold, when I come to the children of [[people/Jacob|Israel]], and tell them, 'The God of your fathers has sent me to you;' and they ask me, 'What is his name?' What should I tell them?" ^13

[[people/YHVH|God]] said to [[people/Moses|Moses]], "[[people/YHVH|I AM]] WHO I AM," and he said, "You shall tell the children of [[people/Jacob|Israel]] this:  'I AM has sent me to you.'" ^14

[[people/YHVH|God]] said moreover to [[people/Moses|Moses]], "You shall tell the children of [[people/Jacob|Israel]] this, 'Yahweh, the God of your fathers, [[people/YHVH|the God of Abraham, the God of Isaac, and the God of Jacob]], has sent me to you.' This is my name forever, and this is my memorial to all generations. ^15

Go, and gather the elders of Israel together, and tell them, 'Yahweh, the God of your fathers, the God of Abraham, of Isaac, and of Jacob, has appeared to me, saying, "I have surely visited you, and seen that which is done to you in Egypt; ^16

and I have said, I will bring you up out of the affliction of Egypt to the land of the Canaanite, the Hittite, the Amorite, the Perizzite, the Hivite, and the Jebusite, to a land flowing with milk and honey."' ^17

They will listen to your voice, and you shall come, you and the elders of Israel, to the king of Egypt, and you shall tell him, 'Yahweh, the [[people/YHVH|God]] of the Hebrews, has met with us. Now please let us go three days' journey into the wilderness, that we may sacrifice to Yahweh, our God.' ^18

I know that the king of Egypt won't give you permission to go, no, not by a mighty hand. ^19

I will put forth my hand and strike Egypt with all my wonders which I will do in the midst of it, and after that he will let you go. ^20

I will give this people favor in the sight of the Egyptians, and it will happen that when you go, you shall not go empty-handed. ^21

But every woman shall ask of her neighbor, and of her who visits her house, jewels of silver, jewels of gold, and clothing; and you shall put them on your sons, and on your daughters. You shall despoil the Egyptians. ^22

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