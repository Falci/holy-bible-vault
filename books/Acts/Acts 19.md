---
type: chapter
book: Acts 
book_id: 44 
chapter: 19
verses: 41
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
## Chapter 19
It happened that, while [[people/Apollos|Apollos]] was at Corinth, [[people/Saul_2|Paul]], having passed through the upper country, came to Ephesus, and found certain disciples. ^1

He said to them, "Did you receive the Holy Spirit when you believed?" They said to him, "No, we haven't even heard that there is a Holy Spirit." ^2

He said, "Into what then were you baptized?"  They said, "Into [[people/John|John]]'s baptism." ^3

[[people/Saul_2|Paul]] said, "[[people/John|John]] indeed baptized with the baptism of repentance, saying to the people that they should believe in the one who would come after him, that is, in [[people/YHVH|Jesus]]." ^4

When they heard this, they were baptized in the name of the [[people/YHVH|Lord Jesus]]. ^5

When [[people/Saul_2|Paul]] had laid his hands on them, the Holy Spirit came on them, and they spoke with other languages and prophesied. ^6

They were about twelve men in all. ^7

He entered into the synagogue, and spoke boldly for a period of three months, reasoning and persuading about the things concerning the Kingdom of [[people/YHVH|God]]. ^8

But when some were hardened and disobedient, speaking evil of the Way before the multitude, he departed from them, and separated the disciples, reasoning daily in the school of [[people/Tyrannus|Tyrannus]]. ^9

This continued for two years, so that all those who lived in Asia heard the word of the [[people/YHVH|Lord]] Jesus, both Jews and Greeks. ^10

[[people/YHVH|God]] worked special miracles by the hands of [[people/Saul_2|Paul]], ^11

so that even handkerchiefs or aprons were carried away from his body to the sick, and the evil spirits went out. ^12

But some of the itinerant Jews, exorcists, took on themselves to invoke over those who had the evil spirits the name of the Lord [[people/YHVH|Jesus]], saying, "We adjure you by Jesus whom [[people/Saul_2|Paul]] preaches." ^13

There were seven sons of one [[people/Sceva|Sceva]], a Jewish chief priest, who did this. ^14

The evil spirit answered, "[[people/YHVH|Jesus]] I know, and [[people/Saul_2|Paul]] I know, but who are you?" ^15

The man in whom the evil spirit was leaped on them, and overpowered them, and prevailed against them, so that they fled out of that house naked and wounded. ^16

This became known to all, both Jews and Greeks, who lived at Ephesus. Fear fell on them all, and the name of the [[people/YHVH|Lord Jesus]] was magnified. ^17

Many also of those who had believed came, confessing, and declaring their deeds. ^18

Many of those who practiced magical arts brought their books together and burned them in the sight of all. They counted the price of them, and found it to be fifty thousand pieces of silver.{The 50,000 pieces of silver here probably referred to 50,000 drachmas.  If so, the value of the burned books was equivalent to about 160 man-years of wages for agricultural laborers} ^19

So the word of the [[people/YHVH|Lord]] was growing and becoming mighty. ^20

Now after these things had ended, [[people/Saul_2|Paul]] determined in the spirit, when he had passed through Macedonia and Achaia, to go to Jerusalem, saying, "After I have been there, I must also see Rome." ^21

Having sent into Macedonia two of those who served him, [[people/Timothy|Timothy]] and [[people/Erastus|Erastus]], he himself stayed in Asia for a while. ^22

About that time there arose no small stir concerning the Way. ^23

For a certain man named [[people/Demetrius|Demetrius]], a silversmith, who made silver shrines of Artemis, brought no little business to the craftsmen, ^24

whom he gathered together, with the workmen of like occupation, and said, "Sirs, you know that by this business we have our wealth. ^25

You see and hear, that not at Ephesus alone, but almost throughout all Asia, this [[people/Saul_2|Paul]] has persuaded and turned away many people, saying that they are no gods, that are made with hands. ^26

Not only is there danger that this our trade come into disrepute, but also that the temple of the great goddess Artemis will be counted as nothing, and her majesty destroyed, whom all Asia and the world worships." ^27

When they heard this they were filled with anger, and cried out, saying, "Great is Artemis of the Ephesians!" ^28

The whole city was filled with confusion, and they rushed with one accord into the theater, having seized [[people/Gaius|Gaius]] and [[people/Aristarchus|Aristarchus]], men of Macedonia, [[people/Saul_2|Paul]]'s companions in travel. ^29

When [[people/Saul_2|Paul]] wanted to enter in to the people, the disciples didn't allow him. ^30

Certain also of the Asiarchs, being his friends, sent to him and begged him not to venture into the theater. ^31

Some therefore cried one thing, and some another, for the assembly was in confusion.  Most of them didn't know why they had come together. ^32

They brought [[people/Alexander_3|Alexander]] out of the multitude, the Jews putting him forward.  Alexander beckoned with his hand, and would have made a defense to the people. ^33

But when they perceived that he was a Jew, all with one voice for a time of about two hours cried out, "Great is Artemis of the Ephesians!" ^34

When the town clerk had quieted the multitude, he said, "You men of Ephesus, what man is there who doesn't know that the city of the Ephesians is temple keeper of the great goddess Artemis, and of the image which fell down from Zeus? ^35

Seeing then that these things can't be denied, you ought to be quiet, and to do nothing rash. ^36

For you have brought these men here, who are neither robbers of temples nor blasphemers of your goddess. ^37

If therefore [[people/Demetrius|Demetrius]] and the craftsmen who are with him have a matter against anyone, the courts are open, and there are proconsuls.  Let them press charges against one another. ^38

But if you seek anything about other matters, it will be settled in the regular assembly. ^39

For indeed we are in danger of being accused concerning this day's riot, there being no cause.  Concerning it, we wouldn't be able to give an account of this commotion." ^40

When he had thus spoken, he dismissed the assembly. ^41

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