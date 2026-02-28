---
type: chapter
book: Psalms 
book_id: 19 
chapter: 105
verses: 45
---
# Psalms 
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
## Chapter 105
Give thanks to Yahweh!  Call on his name!  Make his doings known among the peoples. ^1

Sing to him, sing praises to him!  Tell of all his marvelous works. ^2

Glory in his holy name.  Let the heart of those who seek Yahweh rejoice. ^3

Seek Yahweh and his strength.  Seek his face forever more. ^4

Remember his marvelous works that he has done; his wonders, and the judgments of his mouth, ^5

you seed of [[people/Abram|Abraham]], his servant, you children of [[people/Jacob|Jacob]], his chosen ones. ^6

He is Yahweh, our God.  His judgments are in all the earth. ^7

He has remembered his covenant forever, the word which he commanded to a thousand generations, ^8

the covenant which he made with [[people/Abram|Abraham]], his oath to [[people/Isaac|Isaac]], ^9

and confirmed the same to [[people/Jacob|Jacob]] for a statute; to [[people/Jacob|Israel]] for an everlasting covenant, ^10

saying, "To you I will give the land of Canaan, the lot of your inheritance;" ^11

when they were but a few men in number, yes, very few, and foreigners in it. ^12

They went about from nation to nation, from one kingdom to another people. ^13

He allowed no one to do them wrong.  Yes, he reproved kings for their sakes, ^14

"Don't touch my anointed ones!  Do my prophets no harm!" ^15

He called for a famine on the land.  He destroyed the food supplies. ^16

He sent a man before them.  [[people/Joseph|Joseph]] was sold for a slave. ^17

They bruised his feet with shackles.  His neck was locked in irons, ^18

until the time that his word happened, and Yahweh's word proved him true. ^19

The king sent and freed him; even the ruler of peoples, and let him go free. ^20

He made him lord of his house, and ruler of all of his possessions; ^21

to discipline his princes at his pleasure, and to teach his elders wisdom. ^22

Israel also came into Egypt.  Jacob sojourned in the land of Ham. ^23

He increased his people greatly, and made them stronger than their adversaries. ^24

He turned their heart to hate his people, to conspire against his servants. ^25

He sent [[people/Moses|Moses]], his servant, and [[people/Aaron|Aaron]], whom he had chosen. ^26

They performed miracles among them, and wonders in the land of Ham. ^27

He sent darkness, and made it dark.  They didn't rebel against his words. ^28

He turned their waters into blood, and killed their fish. ^29

Their land swarmed with frogs, even in the chambers of their kings. ^30

He spoke, and swarms of flies came, and lice in all their borders. ^31

He gave them hail for rain, with lightning in their land. ^32

He struck their vines and also their fig trees, and shattered the trees of their country. ^33

He spoke, and the locusts came, and the grasshoppers, without number, ^34

ate up every plant in their land; and ate up the fruit of their ground. ^35

He struck also all the firstborn in their land, the first fruits of all their manhood. ^36

He brought them forth with silver and gold.  There was not one feeble person among his tribes. ^37

Egypt was glad when they departed, for the fear of them had fallen on them. ^38

He spread a cloud for a covering, fire to give light in the night. ^39

They asked, and he brought quails, and satisfied them with the bread of the sky. ^40

He opened the rock, and waters gushed out.  They ran as a river in the dry places. ^41

For he remembered his holy word, and [[people/Abram|Abraham]], his servant. ^42

He brought forth his people with joy, his chosen with singing. ^43

He gave them the lands of the nations.  They took the labor of the peoples in possession, ^44

that they might keep his statutes, and observe his laws. Praise Yah! ^45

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