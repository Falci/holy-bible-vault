---
type: chapter
book: Genesis 
book_id: 1 
chapter: 25
verses: 34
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
## Chapter 25
[[people/Abram|Abraham]] took another wife, and her name was [[people/Keturah|Keturah]]. ^1

She bore him [[people/Zimran|Zimran]], [[people/Jokshan|Jokshan]], [[people/Medan|Medan]], [[people/Midian|Midian]], [[people/Ishbak|Ishbak]], and [[people/Shuah|Shuah]]. ^2

[[people/Jokshan|Jokshan]] became the father of [[people/Sheba_3|Sheba]], and [[people/Dedan_2|Dedan]].  The sons of Dedan were Asshurim, Letushim, and Leummim. ^3

The sons of [[people/Midian|Midian]]:  [[people/Ephah|Ephah]], [[people/Epher|Epher]], [[people/Hanoch|Hanoch]], [[people/Abida|Abida]], and [[people/Eldaah|Eldaah]]. All these were the children of [[people/Keturah|Keturah]]. ^4

[[people/Abram|Abraham]] gave all that he had to [[people/Isaac|Isaac]], ^5

but to the sons of [[people/Abram|Abraham]]'s concubines, Abraham gave gifts. He sent them away from [[people/Isaac|Isaac]] his son, while he yet lived, eastward, to the east country. ^6

These are the days of the years of [[people/Abram|Abraham]]'s life which he lived: one hundred seventy-five years. ^7

[[people/Abram|Abraham]] gave up the spirit, and died in a good old age, an old man, and full of years, and was gathered to his people. ^8

[[people/Isaac|Isaac]] and [[people/Ishmael|Ishmael]], his sons, buried him in the cave of Machpelah, in the field of [[people/Ephron|Ephron]], the son of [[people/Zohar|Zohar]] the Hittite, which is before Mamre, ^9

the field which [[people/Abram|Abraham]] purchased of the children of [[people/Heth|Heth]]. Abraham was buried there with [[people/Sarai|Sarah]], his wife. ^10

It happened after the death of [[people/Abram|Abraham]] that [[people/YHVH|God]] blessed [[people/Isaac|Isaac]], his son.  Isaac lived by Beer Lahai Roi. ^11

Now this is the history of the generations of [[people/Ishmael|Ishmael]], [[people/Abram|Abraham]]'s son, whom [[people/Hagar|Hagar]] the Egyptian, [[people/Sarai|Sarah]]'s handmaid, bore to Abraham. ^12

These are the names of the sons of [[people/Ishmael|Ishmael]], by their names, according to the order of their birth:  the firstborn of Ishmael, [[people/Nebaioth|Nebaioth]], then [[people/Kedar|Kedar]], [[people/Adbeel|Adbeel]], [[people/Mibsam|Mibsam]], ^13

[[people/Mishma|Mishma]], [[people/Dumah|Dumah]], [[people/Massa|Massa]], ^14

[[people/Hadad|Hadad]], [[people/Tema|Tema]], [[people/Jetur|Jetur]], [[people/Naphish|Naphish]], and [[people/Kedemah|Kedemah]]. ^15

These are the sons of [[people/Ishmael|Ishmael]], and these are their names, by their villages, and by their encampments:  twelve princes, according to their nations. ^16

These are the years of the life of [[people/Ishmael|Ishmael]]:  one hundred thirty-seven years.  He gave up the spirit and died, and was gathered to his people. ^17

They lived from Havilah to Shur that is before Egypt, as you go toward Assyria.  He lived opposite all his relatives. ^18

This is the history of the generations of [[people/Isaac|Isaac]], [[people/Abram|Abraham]]'s son. Abraham became the father of Isaac. ^19

[[people/Isaac|Isaac]] was forty years old when he took [[people/Rebekah|Rebekah]], the daughter of [[people/Bethuel|Bethuel]] the Syrian of Paddan Aram, the sister of [[people/Laban|Laban]] the Syrian, to be his wife. ^20

[[people/Isaac|Isaac]] entreated Yahweh for his wife, because she was barren. Yahweh was entreated by him, and [[people/Rebekah|Rebekah]] his wife conceived. ^21

The children struggled together within her.  She said, "If it be so, why do I live?"  She went to inquire of Yahweh. ^22

Yahweh said to her, Two nations are in your womb. Two peoples will be separated from your body. The one people will be stronger than the other people. The elder will serve the younger. ^23

When her days to be delivered were fulfilled, behold, there were twins in her womb. ^24

The first came out red all over, like a hairy garment. They named him [[people/Esau|Esau]]. ^25

After that, his brother came out, and his hand had hold on Esau's heel.  He was named [[people/Jacob|Jacob]].  Isaac was sixty years old when she bore them. ^26

The boys grew.  [[people/Esau|Esau]] was a skillful hunter, a man of the field. [[people/Jacob|Jacob]] was a quiet man, living in tents. ^27

Now [[people/Isaac|Isaac]] loved [[people/Esau|Esau]], because he ate his venison. [[people/Rebekah|Rebekah]] loved [[people/Jacob|Jacob]]. ^28

[[people/Jacob|Jacob]] boiled stew.  [[people/Esau|Esau]] came in from the field, and he was famished. ^29

[[people/Esau|Esau]] said to [[people/Jacob|Jacob]], "Please feed me with that same red stew, for I am famished."  Therefore his name was called [[people/Esau|Edom]]. ^30

[[people/Jacob|Jacob]] said, "First, sell me your birthright." ^31

[[people/Esau|Esau]] said, "Behold, I am about to die.  What good is the birthright to me?" ^32

[[people/Jacob|Jacob]] said, "Swear to me first."  He swore to him. He sold his birthright to Jacob. ^33

[[people/Jacob|Jacob]] gave [[people/Esau|Esau]] bread and stew of lentils.  He ate and drank, rose up, and went his way.  So Esau despised his birthright. ^34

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