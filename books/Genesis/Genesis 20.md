---
type: chapter
book: Genesis 
book_id: 1 
chapter: 20
verses: 18
---
# Genesis 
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
## Chapter 20
[[people/Abram|Abraham]] traveled from there toward the land of the South, and lived between Kadesh and Shur.  He lived as a foreigner in Gerar. ^1

[[people/Abram|Abraham]] said about [[people/Sarai|Sarah]] his wife, "She is my sister." [[people/Abimelech|Abimelech]] king of Gerar sent, and took Sarah. ^2

But [[people/YHVH|God]] came to [[people/Abimelech|Abimelech]] in a dream of the night, and said to him, "Behold, you are a dead man, because of the woman whom you have taken.  For she is a man's wife." ^3

Now [[people/Abimelech|Abimelech]] had not come near her.  He said, "[[people/YHVH|Lord]], will you kill even a righteous nation? ^4

Didn't he tell me, 'She is my sister?'  She, even she herself, said, 'He is my brother.'  In the integrity of my heart and the innocence of my hands have I done this." ^5

[[people/YHVH|God]] said to him in the dream, "Yes, I know that in the integrity of your heart you have done this, and I also withheld you from sinning against me.  Therefore I didn't allow you to touch her. ^6

Now therefore, restore the man's wife.  For he is a prophet, and he will pray for you, and you will live.  If you don't restore her, know for sure that you will die, you, and all who are yours." ^7

[[people/Abimelech|Abimelech]] rose early in the morning, and called all his servants, and told all these things in their ear. The men were very scared. ^8

Then [[people/Abimelech|Abimelech]] called [[people/Abram|Abraham]], and said to him, "What have you done to us?  How have I sinned against you, that you have brought on me and on my kingdom a great sin? You have done deeds to me that ought not to be done!" ^9

[[people/Abimelech|Abimelech]] said to [[people/Abram|Abraham]], "What did you see, that you have done this thing?" ^10

[[people/Abram|Abraham]] said, "Because I thought, 'Surely the fear of [[people/YHVH|God]] is not in this place.  They will kill me for my wife's sake.' ^11

Besides, she is indeed my sister, the daughter of my father, but not the daughter of my mother; and she became my wife. ^12

It happened, when [[people/YHVH|God]] caused me to wander from my father's house, that I said to her, 'This is your kindness which you shall show to me.  Everywhere that we go, say of me, "He is my brother."'" ^13

[[people/Abimelech|Abimelech]] took sheep and oxen, male servants and female servants, and gave them to [[people/Abram|Abraham]], and restored [[people/Sarai|Sarah]], his wife, to him. ^14

[[people/Abimelech|Abimelech]] said, "Behold, my land is before you. Dwell where it pleases you." ^15

To [[people/Sarai|Sarah]] he said, "Behold, I have given your brother a thousand pieces of silver.  Behold, it is for you a covering of the eyes to all that are with you.  In front of all you are vindicated." ^16

[[people/Abram|Abraham]] prayed to [[people/YHVH|God]].  God healed [[people/Abimelech|Abimelech]], and his wife, and his female servants, and they bore children. ^17

For Yahweh had closed up tight all the wombs of the house of [[people/Abimelech|Abimelech]], because of [[people/Sarai|Sarah]], [[people/Abram|Abraham]]'s wife. ^18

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