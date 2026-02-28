---
type: chapter
book: Genesis 
book_id: 1 
chapter: 32
verses: 32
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
## Chapter 32
[[people/Jacob|Jacob]] went on his way, and the angels of [[people/YHVH|God]] met him. ^1

When he saw them, [[people/Jacob|Jacob]] said, "This is [[people/YHVH|God]]'s army." He called the name of that place Mahanaim. ^2

[[people/Jacob|Jacob]] sent messengers in front of him to [[people/Esau|Esau]], his brother, to the land of [[people/Seir|Seir]], the field of [[people/Esau|Edom]]. ^3

He commanded them, saying, "This is what you shall tell my lord, [[people/Esau|Esau]]:  'This is what your servant, [[people/Jacob|Jacob]], says. I have lived as a foreigner with [[people/Laban|Laban]], and stayed until now. ^4

I have oxen, donkeys, flocks, male servants, and female servants. I have sent to tell my lord, that I may find favor in your sight.'" ^5

The messengers returned to [[people/Jacob|Jacob]], saying, "We came to your brother [[people/Esau|Esau]].  Not only that, but he comes to meet you, and four hundred men with him." ^6

Then [[people/Jacob|Jacob]] was greatly afraid and was distressed. He divided the people who were with him, and the flocks, and the herds, and the camels, into two companies; ^7

and he said, "If [[people/Esau|Esau]] comes to the one company, and strikes it, then the company which is left will escape." ^8

[[people/Jacob|Jacob]] said, "[[people/YHVH|God]] of my father [[people/Abram|Abraham]], and God of my father [[people/Isaac|Isaac]], Yahweh, who said to me, 'Return to your country, and to your relatives, and I will do you good,' ^9

I am not worthy of the least of all the loving kindnesses, and of all the truth, which you have shown to your servant; for with just my staff I passed over this Jordan; and now I have become two companies. ^10

Please deliver me from the hand of my brother, from the hand of [[people/Esau|Esau]]: for I fear him, lest he come and strike me, and the mothers with the children. ^11

You said, 'I will surely do you good, and make your seed as the sand of the sea, which can't be numbered because there are so many.'" ^12

He lodged there that night, and took from that which he had with him, a present for [[people/Esau|Esau]], his brother: ^13

two hundred female goats and twenty male goats, two hundred ewes and twenty rams, ^14

thirty milk camels and their colts, forty cows, ten bulls, twenty female donkeys and ten foals. ^15

He delivered them into the hands of his servants, every herd by itself, and said to his servants, "Pass over before me, and put a space between herd and herd." ^16

He commanded the foremost, saying, "When [[people/Esau|Esau]], my brother, meets you, and asks you, saying, 'Whose are you?  Where are you going? Whose are these before you?' ^17

Then you shall say, 'They are your servant, [[people/Jacob|Jacob]]'s. It is a present sent to my lord, [[people/Esau|Esau]].  Behold, he also is behind us.'" ^18

He commanded also the second, and the third, and all that followed the herds, saying, "This is how you shall speak to [[people/Esau|Esau]], when you find him. ^19

You shall say, 'Not only that, but behold, your servant, [[people/Jacob|Jacob]], is behind us.'"  For, he said, "I will appease him with the present that goes before me, and afterward I will see his face. Perhaps he will accept me." ^20

So the present passed over before him, and he himself lodged that night in the camp. ^21

He rose up that night, and took his two wives, and his two handmaids, and his eleven sons, and passed over the ford of the Jabbok. ^22

He took them, and sent them over the stream, and sent over that which he had. ^23

[[people/Jacob|Jacob]] was left alone, and wrestled with a man there until the breaking of the day. ^24

When he saw that he didn't prevail against him, he touched the hollow of his thigh, and the hollow of [[people/Jacob|Jacob]]'s thigh was strained, as he wrestled. ^25

The man said, "Let me go, for the day breaks."  Jacob said, "I won't let you go, unless you bless me." ^26

He said to him, "What is your name?"  He said, "[[people/Jacob|Jacob]]." ^27

He said, "Your name will no longer be called [[people/Jacob|Jacob]], but [[people/Jacob|Israel]]; for you have fought with [[people/YHVH|God]] and with men, and have prevailed." ^28

[[people/Jacob|Jacob]] asked him, "Please tell me your name." He said, "Why is it that you ask what my name is?" He blessed him there. ^29

[[people/Jacob|Jacob]] called the name of the place Peniel{Peniel means "face of [[people/YHVH|God]]."}: for, he said, "I have seen God face to face, and my life is preserved." ^30

The sun rose on him as he passed over Peniel, and he limped because of his thigh. ^31

Therefore the children of [[people/Jacob|Israel]] don't eat the sinew of the hip, which is on the hollow of the thigh, to this day, because he touched the hollow of [[people/Jacob|Jacob]]'s thigh in the sinew of the hip. ^32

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