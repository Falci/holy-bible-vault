---
type: chapter
book: Acts 
book_id: 44 
chapter: 17
verses: 34
---
# Acts 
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
## Chapter 17
Now when they had passed through Amphipolis and Apollonia, they came to Thessalonica, where there was a Jewish synagogue. ^1

[[people/Saul_2|Paul]], as was his custom, went in to them, and for three Sabbath days reasoned with them from the Scriptures, ^2

explaining and demonstrating that the [[people/YHVH|Christ]] had to suffer and rise again from the dead, and saying, "This [[people/YHVH|Jesus]], whom I proclaim to you, is the Christ." ^3

Some of them were persuaded, and joined [[people/Saul_2|Paul]] and [[people/Silas|Silas]], of the devout Greeks a great multitude, and not a few of the chief women. ^4

But the unpersuaded Jews took along{TR reads "And the Jews who were unpersuaded, becoming envious and taking along" instead of "But the unpersuaded Jews took along"} some wicked men from the marketplace, and gathering a crowd, set the city in an uproar.  Assaulting the house of [[people/Jason|Jason]], they sought to bring them out to the people. ^5

When they didn't find them, they dragged [[people/Jason|Jason]] and certain brothers{The word for "brothers" here and where the context allows may be also correctly translated "brothers and sisters" or "siblings."} before the rulers of the city, crying, "These who have turned the world upside down have come here also, ^6

whom [[people/Jason|Jason]] has received.  These all act contrary to the decrees of [[people/Claudius|Caesar]], saying that there is another king, [[people/YHVH|Jesus]]!" ^7

The multitude and the rulers of the city were troubled when they heard these things. ^8

When they had taken security from [[people/Jason|Jason]] and the rest, they let them go. ^9

The brothers immediately sent [[people/Saul_2|Paul]] and [[people/Silas|Silas]] away by night to Beroea. When they arrived, they went into the Jewish synagogue. ^10

Now these were more noble than those in Thessalonica, in that they received the word with all readiness of the mind, examining the Scriptures daily to see whether these things were so. ^11

Many of them therefore believed; also of the prominent Greek women, and not a few men. ^12

But when the Jews of Thessalonica had knowledge that the word of [[people/YHVH|God]] was proclaimed by [[people/Saul_2|Paul]] at Beroea also, they came there likewise, agitating the multitudes. ^13

Then the brothers immediately sent out [[people/Saul_2|Paul]] to go as far as to the sea, and [[people/Silas|Silas]] and [[people/Timothy|Timothy]] still stayed there. ^14

But those who escorted [[people/Saul_2|Paul]] brought him as far as Athens. Receiving a commandment to [[people/Silas|Silas]] and [[people/Timothy|Timothy]] that they should come to him very quickly, they departed. ^15

Now while [[people/Saul_2|Paul]] waited for them at Athens, his spirit was provoked within him as he saw the city full of idols. ^16

So he reasoned in the synagogue with the Jews and the devout persons, and in the marketplace every day with those who met him. ^17

Some of the Epicurean and Stoic philosophers also{TR omits "also"} were conversing with him.  Some said, "What does this babbler want to say?"  Others said, "He seems to be advocating foreign deities," because he preached [[people/YHVH|Jesus]] and the resurrection. ^18

They took hold of him, and brought him to the Areopagus, saying, "May we know what this new teaching is, which is spoken by you? ^19

For you bring certain strange things to our ears. We want to know therefore what these things mean." ^20

Now all the Athenians and the strangers living there spent their time in nothing else, but either to tell or to hear some new thing. ^21

[[people/Saul_2|Paul]] stood in the middle of the Areopagus, and said, "You men of Athens, I perceive that you are very religious in all things. ^22

For as I passed along, and observed the objects of your worship, I found also an altar with this inscription:  'TO AN UNKNOWN GOD.' What therefore you worship in ignorance, this I announce to you. ^23

The [[people/YHVH|God]] who made the world and all things in it, he, being [[people/YHVH_2|Lord of heaven and earth]], doesn't dwell in temples made with hands, ^24

neither is he served by men's hands, as though he needed anything, seeing he himself gives to all life and breath, and all things. ^25

He made from one blood every nation of men to dwell on all the surface of the earth, having determined appointed seasons, and the boundaries of their dwellings, ^26

that they should seek the Lord, if perhaps they might reach out for him and find him, though he is not far from each one of us. ^27

'For in him we live, and move, and have our being.'  As some of your own poets have said, 'For we are also his offspring.' ^28

Being then the offspring of [[people/YHVH|God]], we ought not to think that the Divine Nature is like gold, or silver, or stone, engraved by art and design of man. ^29

The times of ignorance therefore [[people/YHVH|God]] overlooked. But now he commands that all people everywhere should repent, ^30

because he has appointed a day in which he will judge the world in righteousness by the man whom he has ordained; of which he has given assurance to all men, in that he has raised him from the dead." ^31

Now when they heard of the resurrection of the dead, some mocked; but others said, "We want to hear you again concerning this." ^32

Thus [[people/Saul_2|Paul]] went out from among them. ^33

But certain men joined with him, and believed, among whom also was [[people/Dionysius|Dionysius]] the Areopagite, and a woman named [[people/Damaris|Damaris]], and others with them. ^34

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