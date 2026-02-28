---
type: chapter
book: Acts 
book_id: 44 
chapter: 18
verses: 28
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
## Chapter 18
After these things Paul departed from Athens, and came to Corinth. ^1

He found a certain Jew named [[people/Aquila|Aquila]], a man of Pontus by race, who had recently come from Italy, with his wife [[people/Priscilla|Priscilla]], because [[people/Claudius|Claudius]] had commanded all the Jews to depart from Rome. He came to them, ^2

and because he practiced the same trade, he lived with them and worked, for by trade they were tent makers. ^3

He reasoned in the synagogue every Sabbath, and persuaded Jews and Greeks. ^4

But when [[people/Silas|Silas]] and [[people/Timothy|Timothy]] came down from Macedonia, [[people/Saul_2|Paul]] was compelled by the Spirit, testifying to the Jews that [[people/YHVH|Jesus]] was the [[people/YHVH|Christ]]. ^5

When they opposed him and blasphemed, he shook out his clothing and said to them, "Your blood be on your own heads!  I am clean. From now on, I will go to the Gentiles!" ^6

He departed there, and went into the house of a certain man named Justus, one who worshiped [[people/YHVH|God]], whose house was next door to the synagogue. ^7

[[people/Crispus|Crispus]], the ruler of the synagogue, believed in the [[people/YHVH|Lord]] with all his house.  Many of the Corinthians, when they heard, believed and were baptized. ^8

The [[people/YHVH|Lord]] said to [[people/Saul_2|Paul]] in the night by a vision, "Don't be afraid, but speak and don't be silent; ^9

for I am with you, and no one will attack you to harm you, for I have many people in this city." ^10

He lived there a year and six months, teaching the word of [[people/YHVH|God]] among them. ^11

But when [[people/Gallio|Gallio]] was proconsul of Achaia, the Jews with one accord rose up against [[people/Saul_2|Paul]] and brought him before the judgment seat, ^12

saying, "This man persuades men to worship [[people/YHVH|God]] contrary to the law." ^13

But when [[people/Saul_2|Paul]] was about to open his mouth, [[people/Gallio|Gallio]] said to the Jews, "If indeed it were a matter of wrong or of wicked crime, you Jews, it would be reasonable that I should bear with you; ^14

but if they are questions about words and names and your own law, look to it yourselves.  For I don't want to be a judge of these matters." ^15

He drove them from the judgment seat. ^16

Then all the Greeks laid hold on [[people/Crispus|Sosthenes]], the ruler of the synagogue, and beat him before the judgment seat. [[people/Gallio|Gallio]] didn't care about any of these things. ^17

[[people/Saul_2|Paul]], having stayed after this many more days, took his leave of the brothers,{The word for "brothers" here and where the context allows may also be correctly translated "brothers and sisters" or "siblings."} and sailed from there for Syria, together with [[people/Priscilla|Priscilla]] and [[people/Aquila|Aquila]]. He shaved his head in Cenchreae, for he had a vow. ^18

He came to Ephesus, and he left them there; but he himself entered into the synagogue, and reasoned with the Jews. ^19

When they asked him to stay with them a longer time, he declined; ^20

but taking his leave of them, and saying, "I must by all means keep this coming feast in Jerusalem, but I will return again to you if [[people/YHVH|God]] wills," he set sail from Ephesus. ^21

When he had landed at Caesarea, he went up and greeted the assembly, and went down to Antioch. ^22

Having spent some time there, he departed, and went through the region of Galatia, and Phrygia, in order, establishing all the disciples. ^23

Now a certain Jew named [[people/Apollos|Apollos]], an Alexandrian by race, an eloquent man, came to Ephesus.  He was mighty in the Scriptures. ^24

This man had been instructed in the way of the [[people/YHVH|Lord]]; and being fervent in spirit, he spoke and taught accurately the things concerning [[people/YHVH|Jesus]], although he knew only the baptism of [[people/John|John]]. ^25

He began to speak boldly in the synagogue.  But when [[people/Priscilla|Priscilla]] and [[people/Aquila|Aquila]] heard him, they took him aside, and explained to him the way of [[people/YHVH|God]] more accurately. ^26

When he had determined to pass over into Achaia, the brothers encouraged him, and wrote to the disciples to receive him. When he had come, he greatly helped those who had believed through grace; ^27

for he powerfully refuted the Jews, publicly showing by the Scriptures that [[people/YHVH|Jesus]] was the [[people/YHVH|Christ]]. ^28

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