---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 16
verses: 43
---
# 1 Chronicles 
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
## Chapter 16
They brought in the ark of [[people/YHVH|God]], and set it in the midst of the tent that [[people/David|David]] had pitched for it:  and they offered burnt offerings and peace offerings before God. ^1

When [[people/David|David]] had made an end of offering the burnt offering and the peace offerings, he blessed the people in the name of Yahweh. ^2

He dealt to everyone of Israel, both man and woman, to every one a loaf of bread, and a portion [of flesh], and a cake of raisins. ^3

He appointed certain of the Levites to minister before the ark of Yahweh, and to celebrate and to thank and praise Yahweh, the God of Israel: ^4

[[people/Asaph_2|Asaph]] the chief, and second to him [[people/Zechariah_5|Zechariah]], [[people/Jaaziel|Jeiel]], and [[people/Shemiramoth|Shemiramoth]], and [[people/Jehiel|Jehiel]], and [[people/Mattithiah_2|Mattithiah]], and [[people/Eliab_5|Eliab]], and [[people/Benaiah_4|Benaiah]], and Obed-Edom, and [[people/Jeiel_4|Jeiel]], with stringed instruments and with harps; and Asaph with cymbals, sounding aloud; ^5

and [[people/Benaiah_4|Benaiah]] and [[people/Jaaziel|Jahaziel]] the priests with trumpets continually, before the ark of the covenant of [[people/YHVH|God]]. ^6

Then on that day [[people/David|David]] first ordained to give thanks to Yahweh, by the hand of [[people/Asaph_2|Asaph]] and his brothers. ^7

Oh give thanks to Yahweh.  Call on his name.  Make his doings known among the peoples. ^8

Sing to him.  Sing praises to him.  Tell of all his marvelous works. ^9

Glory in his holy name.  Let the heart of those who seek Yahweh rejoice. ^10

Seek you Yahweh and his strength.  Seek his face forever more. ^11

Remember his marvelous works that he has done, his wonders, and the judgments of his mouth, ^12

you seed of [[people/Jacob|Israel]] his servant, you children of [[people/Jacob|Jacob]], his chosen ones. ^13

He is Yahweh our God.  His judgments are in all the earth. ^14

Remember his covenant forever, the word which he commanded to a thousand generations, ^15

[the covenant] which he made with [[people/Abram|Abraham]], his oath to [[people/Isaac|Isaac]]. ^16

He confirmed the same to [[people/Jacob|Jacob]] for a statute, and to [[people/Jacob|Israel]] for an everlasting covenant, ^17

saying, I will you give the land of Canaan, The lot of your inheritance, ^18

when you were but a few men in number, yes, very few, and foreigners were in it. ^19

They went about from nation to nation, from one kingdom to another people. ^20

He allowed no man to do them wrong.  Yes, he reproved kings for their sakes, ^21

[saying], Don't touch my anointed ones!  Do my prophets no harm. ^22

Sing to Yahweh, all the earth!  Display his salvation from day to day. ^23

Declare his glory among the nations, and his marvelous works among all the peoples. ^24

For great is Yahweh, and greatly to be praised. He also is to be feared above all gods. ^25

For all the gods of the peoples are idols, but Yahweh made the heavens. ^26

Honor and majesty are before him.  Strength and gladness are in his place. ^27

Ascribe to Yahweh, you relatives of the peoples, ascribe to Yahweh glory and strength! ^28

Ascribe to Yahweh the glory due to his name.  Bring an offering, and come before him.  Worship Yahweh in holy array. ^29

Tremble before him, all the earth.  The world also is established that it can't be moved. ^30

Let the heavens be glad, and let the earth rejoice! Let them say among the nations, Yahweh reigns. ^31

Let the sea roar, and its fullness!  Let the field exult, and all that is therein! ^32

Then the trees of the forest will sing for joy before Yahweh, for he comes to judge the earth. ^33

Oh give thanks to Yahweh, for he is good, for his loving kindness endures forever. ^34

Say, Save us, [[people/YHVH|God of our salvation]]!  Gather us together and deliver us from the nations, to give thanks to your holy name, to triumph in your praise. ^35

Blessed be Yahweh, the God of Israel, from everlasting even to everlasting.  All the people said, Amen, and praised Yahweh. ^36

So he left there, before the ark of the covenant of Yahweh, [[people/Asaph_2|Asaph]] and his brothers, to minister before the ark continually, as every day's work required; ^37

and Obed-Edom with their brothers, sixty-eight; Obed-Edom also the son of [[people/Jeduthun|Jeduthun]] and [[people/Hosah|Hosah]] to be doorkeepers; ^38

and [[people/Zadok_3|Zadok]] the priest, and his brothers the priests, before the tent of Yahweh in the high place that was at Gibeon, ^39

to offer burnt offerings to Yahweh on the altar of burnt offering continually morning and evening, even according to all that is written in the law of Yahweh, which he commanded to [[people/Jacob|Israel]]; ^40

and with them [[people/Heman_2|Heman]] and [[people/Jeduthun|Jeduthun]], and the rest who were chosen, who were mentioned by name, to give thanks to Yahweh, because his loving kindness endures forever; ^41

and with them [[people/Heman_2|Heman]] and [[people/Jeduthun|Jeduthun]] [with] trumpets and cymbals for those that should sound aloud, and [with] instruments for the songs of [[people/YHVH|God]]; and the sons of Jeduthun to be at the gate. ^42

All the people departed every man to his house: and [[people/David|David]] returned to bless his house. ^43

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