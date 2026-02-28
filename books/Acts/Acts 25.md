---
type: chapter
book: Acts 
book_id: 44 
chapter: 25
verses: 27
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
## Chapter 25
[[people/Porcius|Festus]] therefore, having come into the province, after three days went up to Jerusalem from Caesarea. ^1

Then the high priest and the principal men of the Jews informed him against [[people/Saul_2|Paul]], and they begged him, ^2

asking a favor against him, that he would summon him to Jerusalem; plotting to kill him on the way. ^3

However [[people/Porcius|Festus]] answered that [[people/Saul_2|Paul]] should be kept in custody at Caesarea, and that he himself was about to depart shortly. ^4

"Let them therefore," said he, "that are in power among you go down with me, and if there is anything wrong in the man, let them accuse him." ^5

When he had stayed among them more than ten days, he went down to Caesarea, and on the next day he sat on the judgment seat, and commanded [[people/Saul_2|Paul]] to be brought. ^6

When he had come, the Jews who had come down from Jerusalem stood around him, bringing against him many and grievous charges which they could not prove, ^7

while he said in his defense, "Neither against the law of the Jews, nor against the temple, nor against [[people/Caesar_2|Caesar]], have I sinned at all." ^8

But [[people/Porcius|Festus]], desiring to gain favor with the Jews, answered [[people/Saul_2|Paul]] and said, "Are you willing to go up to Jerusalem, and be judged by me there concerning these things?" ^9

But [[people/Saul_2|Paul]] said, "I am standing before [[people/Caesar_2|Caesar]]'s judgment seat, where I ought to be tried.  I have done no wrong to the Jews, as you also know very well. ^10

For if I have done wrong, and have committed anything worthy of death, I don't refuse to die; but if none of those things is true that they accuse me of, no one can give me up to them. I appeal to [[people/Caesar_2|Caesar]]!" ^11

Then [[people/Porcius|Festus]], when he had conferred with the council, answered, "You have appealed to [[people/Caesar_2|Caesar]].  To Caesar you shall go." ^12

Now when some days had passed, Agrippa the King and [[people/Bernice|Bernice]] arrived at Caesarea, and greeted [[people/Porcius|Festus]]. ^13

As he stayed there many days, [[people/Porcius|Festus]] laid [[people/Saul_2|Paul]]'s case before the king, saying, "There is a certain man left a prisoner by [[people/Felix|Felix]]; ^14

about whom, when I was at Jerusalem, the chief priests and the elders of the Jews informed me, asking for a sentence against him. ^15

To whom I answered that it is not the custom of the Romans to give up any man to destruction, before the accused has met the accusers face to face, and has had opportunity to make his defense concerning the matter laid against him. ^16

When therefore they had come together here, I didn't delay, but on the next day sat on the judgment seat, and commanded the man to be brought. ^17

Concerning whom, when the accusers stood up, they brought no charge of such things as I supposed; ^18

but had certain questions against him about their own religion, and about one [[people/YHVH|Jesus]], who was dead, whom [[people/Saul_2|Paul]] affirmed to be alive. ^19

Being perplexed how to inquire concerning these things, I asked whether he was willing to go to Jerusalem and there be judged concerning these matters. ^20

But when [[people/Saul_2|Paul]] had appealed to be kept for the decision of the emperor, I commanded him to be kept until I could send him to [[people/Caesar_2|Caesar]]." ^21

[[people/Agrippa|Agrippa]] said to [[people/Porcius|Festus]], "I also would like to hear the man myself." "Tomorrow," he said, "you shall hear him." ^22

So on the next day, when [[people/Agrippa|Agrippa]] and [[people/Bernice|Bernice]] had come with great pomp, and they had entered into the place of hearing with the commanding officers and principal men of the city, at the command of [[people/Porcius|Festus]], [[people/Saul_2|Paul]] was brought in. ^23

[[people/Porcius|Festus]] said, "[[people/Agrippa|King Agrippa]], and all men who are here present with us, you see this man, about whom all the multitude of the Jews petitioned me, both at Jerusalem and here, crying that he ought not to live any longer. ^24

But when I found that he had committed nothing worthy of death, and as he himself appealed to the emperor I determined to send him. ^25

Of whom I have no certain thing to write to my lord. Therefore I have brought him forth before you, and especially before you, [[people/Agrippa|King Agrippa]], that, after examination, I may have something to write. ^26

For it seems to me unreasonable, in sending a prisoner, not to also specify the charges against him." ^27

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