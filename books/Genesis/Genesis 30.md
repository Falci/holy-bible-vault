---
type: chapter
book: Genesis 
book_id: 1 
chapter: 30
verses: 43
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
## Chapter 30
When [[people/Rachel|Rachel]] saw that she bore [[people/Jacob|Jacob]] no children, Rachel envied her sister.  She said to Jacob, "Give me children, or else I will die." ^1

[[people/Jacob|Jacob]]'s anger was kindled against [[people/Rachel|Rachel]], and he said, "Am I in [[people/YHVH|God]]'s place, who has withheld from you the fruit of the womb?" ^2

She said, "Behold, my maid [[people/Bilhah|Bilhah]].  Go in to her, that she may bear on my knees, and I also may obtain children by her." ^3

She gave him [[people/Bilhah|Bilhah]] her handmaid as wife, and [[people/Jacob|Jacob]] went in to her. ^4

[[people/Bilhah|Bilhah]] conceived, and bore [[people/Jacob|Jacob]] a son. ^5

[[people/Rachel|Rachel]] said, "[[people/YHVH|God]] has judged me, and has also heard my voice, and has given me a son."  Therefore called she his name [[people/Dan|Dan]]. ^6

[[people/Bilhah|Bilhah]], [[people/Rachel|Rachel]]'s handmaid, conceived again, and bore [[people/Jacob|Jacob]] a second son. ^7

[[people/Rachel|Rachel]] said, "With mighty wrestlings have I wrestled with my sister, and have prevailed."  She named him [[people/Naphtali|Naphtali]]. ^8

When [[people/Leah|Leah]] saw that she had finished bearing, she took [[people/Zilpah|Zilpah]], her handmaid, and gave her to [[people/Jacob|Jacob]] as a wife. ^9

[[people/Zilpah|Zilpah]], [[people/Leah|Leah]]'s handmaid, bore [[people/Jacob|Jacob]] a son. ^10

[[people/Leah|Leah]] said, "How fortunate!"  She named him [[people/Gad|Gad]]. ^11

[[people/Zilpah|Zilpah]], [[people/Leah|Leah]]'s handmaid, bore [[people/Jacob|Jacob]] a second son. ^12

[[people/Leah|Leah]] said, "Happy am I, for the daughters will call me happy." She named him [[people/Asher|Asher]]. ^13

[[people/Reuben|Reuben]] went in the days of wheat harvest, and found mandrakes in the field, and brought them to his mother, [[people/Leah|Leah]].  Then [[people/Rachel|Rachel]] said to Leah, "Please give me some of your son's mandrakes." ^14

She said to her, "Is it a small matter that you have taken away my husband?  Would you take away my son's mandrakes, also?" [[people/Rachel|Rachel]] said, "Therefore he will lie with you tonight for your son's mandrakes." ^15

[[people/Jacob|Jacob]] came from the field in the evening, and [[people/Leah|Leah]] went out to meet him, and said, "You must come in to me; for I have surely hired you with my son's mandrakes." He lay with her that night. ^16

[[people/YHVH|God]] listened to [[people/Leah|Leah]], and she conceived, and bore [[people/Jacob|Jacob]] a fifth son. ^17

[[people/Leah|Leah]] said, "[[people/YHVH|God]] has given me my hire, because I gave my handmaid to my husband."  She named him [[people/Issachar|Issachar]]. ^18

[[people/Leah|Leah]] conceived again, and bore a sixth son to [[people/Jacob|Jacob]]. ^19

[[people/Leah|Leah]] said, "[[people/YHVH|God]] has endowed me with a good dowry.  Now my husband will live with me, because I have borne him six sons." She named him [[people/Zebulun|Zebulun]]. ^20

Afterwards, she bore a daughter, and named her [[people/Dinah|Dinah]]. ^21

[[people/YHVH|God]] remembered [[people/Rachel|Rachel]], and God listened to her, and opened her womb. ^22

She conceived, bore a son, and said, "[[people/YHVH|God]] has taken away my reproach." ^23

She named him [[people/Joseph|Joseph]],{Joseph means "may he add."} saying, "May Yahweh add another son to me." ^24

It happened, when [[people/Rachel|Rachel]] had borne [[people/Joseph|Joseph]], that [[people/Jacob|Jacob]] said to [[people/Laban|Laban]], "Send me away, that I may go to my own place, and to my country. ^25

Give me my wives and my children for whom I have served you, and let me go; for you know my service with which I have served you." ^26

[[people/Laban|Laban]] said to him, "If now I have found favor in your eyes, stay here, for I have divined that Yahweh has blessed me for your sake." ^27

He said, "Appoint me your wages, and I will give it." ^28

He said to him, "You know how I have served you, and how your livestock have fared with me. ^29

For it was little which you had before I came, and it has increased to a multitude.  Yahweh has blessed you wherever I turned. Now when will I provide for my own house also?" ^30

He said, "What shall I give you?"  [[people/Jacob|Jacob]] said, "You shall not give me anything.  If you will do this thing for me, I will again feed your flock and keep it. ^31

I will pass through all your flock today, removing from there every speckled and spotted one, and every black one among the sheep, and the spotted and speckled among the goats. This will be my hire. ^32

So my righteousness will answer for me hereafter, when you come concerning my hire that is before you. Every one that is not speckled and spotted among the goats, and black among the sheep, that might be with me, will be counted stolen." ^33

[[people/Laban|Laban]] said, "Behold, I desire it to be according to your word." ^34

That day, he removed the male goats that were streaked and spotted, and all the female goats that were speckled and spotted, every one that had white in it, and all the black ones among the sheep, and gave them into the hand of his sons. ^35

He set three days' journey between himself and [[people/Jacob|Jacob]], and Jacob fed the rest of [[people/Laban|Laban]]'s flocks. ^36

[[people/Jacob|Jacob]] took to himself rods of fresh poplar, almond, plane tree, peeled white streaks in them, and made the white appear which was in the rods. ^37

He set the rods which he had peeled opposite the flocks in the gutters in the watering-troughs where the flocks came to drink. They conceived when they came to drink. ^38

The flocks conceived before the rods, and the flocks brought forth streaked, speckled, and spotted. ^39

[[people/Jacob|Jacob]] separated the lambs, and set the faces of the flocks toward the streaked and all the black in the flock of [[people/Laban|Laban]]: and he put his own droves apart, and didn't put them into Laban's flock. ^40

It happened, whenever the stronger of the flock conceived, that [[people/Jacob|Jacob]] laid the rods before the eyes of the flock in the gutters, that they might conceive among the rods; ^41

but when the flock were feeble, he didn't put them in. So the feebler were [[people/Laban|Laban]]'s, and the stronger [[people/Jacob|Jacob]]'s. ^42

The man increased exceedingly, and had large flocks, female servants and male servants, and camels and donkeys. ^43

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