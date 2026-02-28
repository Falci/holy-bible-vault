---
type: chapter
book: Acts 
book_id: 44 
chapter: 16
verses: 40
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
## Chapter 16
He came to Derbe and Lystra:  and behold, a certain disciple was there, named [[people/Timothy|Timothy]], the son of a Jewess who believed; but his father was a Greek. ^1

The brothers who were at Lystra and Iconium gave a good testimony about him. ^2

[[people/Saul_2|Paul]] wanted to have him go out with him, and he took and circumcised him because of the Jews who were in those parts; for they all knew that his father was a Greek. ^3

As they went on their way through the cities, they delivered the decrees to them to keep which had been ordained by the apostles and elders who were at Jerusalem. ^4

So the assemblies were strengthened in the faith, and increased in number daily. ^5

When they had gone through the region of Phrygia and Galatia, they were forbidden by the Holy Spirit to speak the word in Asia. ^6

When they had come opposite Mysia, they tried to go into Bithynia, but the Spirit didn't allow them. ^7

Passing by Mysia, they came down to Troas. ^8

A vision appeared to [[people/Saul_2|Paul]] in the night.  There was a man of Macedonia standing, begging him, and saying, "Come over into Macedonia and help us." ^9

When he had seen the vision, immediately we sought to go out to Macedonia, concluding that the Lord had called us to preach the Good News to them. ^10

Setting sail therefore from Troas, we made a straight course to Samothrace, and the day following to Neapolis; ^11

and from there to Philippi, which is a city of Macedonia, the foremost of the district, a Roman colony.  We were staying some days in this city. ^12

On the Sabbath day we went forth outside of the city by a riverside, where we supposed there was a place of prayer, and we sat down, and spoke to the women who had come together. ^13

A certain woman named [[people/Lydia|Lydia]], a seller of purple, of the city of Thyatira, one who worshiped [[people/YHVH|God]], heard us; whose heart the [[people/YHVH|Lord]] opened to listen to the things which were spoken by [[people/Saul_2|Paul]]. ^14

When she and her household were baptized, she begged us, saying, "If you have judged me to be faithful to the [[people/YHVH|Lord]], come into my house, and stay."  So she persuaded us. ^15

It happened, as we were going to prayer, that a certain girl having a spirit of divination met us, who brought her masters much gain by fortune telling. ^16

Following [[people/Saul_2|Paul]] and us, she cried out, "These men are servants of the Most High God, who proclaim to us the way of salvation!" ^17

She was doing this for many days.  But [[people/Saul_2|Paul]], becoming greatly annoyed, turned and said to the spirit, "I charge you in the name of [[people/YHVH|Jesus Christ]] to come out of her!" It came out that very hour. ^18

But when her masters saw that the hope of their gain was gone, they seized [[people/Saul_2|Paul]] and [[people/Silas|Silas]], and dragged them into the marketplace before the rulers. ^19

When they had brought them to the magistrates, they said, "These men, being Jews, are agitating our city, ^20

and set forth customs which it is not lawful for us to accept or to observe, being Romans." ^21

The multitude rose up together against them, and the magistrates tore their clothes off of them, and commanded them to be beaten with rods. ^22

When they had laid many stripes on them, they threw them into prison, charging the jailer to keep them safely, ^23

who, having received such a charge, threw them into the inner prison, and secured their feet in the stocks. ^24

But about midnight [[people/Saul_2|Paul]] and [[people/Silas|Silas]] were praying and singing hymns to [[people/YHVH|God]], and the prisoners were listening to them. ^25

Suddenly there was a great earthquake, so that the foundations of the prison were shaken; and immediately all the doors were opened, and everyone's bonds were loosened. ^26

The jailer, being roused out of sleep and seeing the prison doors open, drew his sword and was about to kill himself, supposing that the prisoners had escaped. ^27

But [[people/Saul_2|Paul]] cried with a loud voice, saying, "Don't harm yourself, for we are all here!" ^28

He called for lights and sprang in, and, fell down trembling before [[people/Saul_2|Paul]] and [[people/Silas|Silas]], ^29

and brought them out and said, "Sirs, what must I do to be saved?" ^30

They said, "Believe in the [[people/YHVH|Lord Jesus]] Christ, and you will be saved, you and your household." ^31

They spoke the word of the [[people/YHVH|Lord]] to him, and to all who were in his house. ^32

He took them the same hour of the night, and washed their stripes, and was immediately baptized, he and all his household. ^33

He brought them up into his house, and set food before them, and rejoiced greatly, with all his household, having believed in [[people/YHVH|God]]. ^34

But when it was day, the magistrates sent the sergeants, saying, "Let those men go." ^35

The jailer reported these words to [[people/Saul_2|Paul]], saying, "The magistrates have sent to let you go; now therefore come out, and go in peace." ^36

But [[people/Saul_2|Paul]] said to them, "They have beaten us publicly, without a trial, men who are Romans, and have cast us into prison! Do they now release us secretly?  No, most certainly, but let them come themselves and bring us out!" ^37

The sergeants reported these words to the magistrates, and they were afraid when they heard that they were Romans, ^38

and they came and begged them.  When they had brought them out, they asked them to depart from the city. ^39

They went out of the prison, and entered into [[people/Lydia|Lydia]]'s house. When they had seen the brothers, they encouraged them, and departed. ^40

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