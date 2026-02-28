---
type: chapter
book: Acts 
book_id: 44 
chapter: 10
verses: 48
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
## Chapter 10
Now there was a certain man in Caesarea, [[people/Cornelius|Cornelius]] by name, a centurion of what was called the Italian Regiment, ^1

a devout man, and one who feared [[people/YHVH|God]] with all his house, who gave gifts for the needy generously to the people, and always prayed to God. ^2

At about the ninth hour of the day{3:00 PM}, he clearly saw in a vision an angel of [[people/YHVH|God]] coming to him, and saying to him, "[[people/Cornelius|Cornelius]]!" ^3

He, fastening his eyes on him, and being frightened, said, "What is it, [[people/YHVH|Lord]]?"  He said to him, "Your prayers and your gifts to the needy have gone up for a memorial before [[people/YHVH|God]]. ^4

Now send men to Joppa, and get [[people/Simon|Simon]], who is surnamed [[people/Simon|Peter]]. ^5

He lodges with one [[people/Simon_9|Simon]], a tanner, whose house is by the seaside.{TR adds "This one will tell you what it is necessary for you to do."}" ^6

When the angel who spoke to him had departed, Cornelius called two of his household servants and a devout soldier of those who waited on him continually. ^7

Having explained everything to them, he sent them to Joppa. ^8

Now on the next day as they were on their journey, and got close to the city, [[people/Simon|Peter]] went up on the housetop to pray at about noon. ^9

He became hungry and desired to eat, but while they were preparing, he fell into a trance. ^10

He saw heaven opened and a certain container descending to him, like a great sheet let down by four corners on the earth, ^11

in which were all kinds of four-footed animals of the earth, wild animals, reptiles, and birds of the sky. ^12

A voice came to him, "Rise, [[people/Simon|Peter]], kill and eat!" ^13

But [[people/Simon|Peter]] said, "Not so, Lord; for I have never eaten anything that is common or unclean." ^14

A voice came to him again the second time, "What [[people/YHVH|God]] has cleansed, you must not call unclean." ^15

This was done three times, and immediately the vessel was received up into heaven. ^16

Now while [[people/Simon|Peter]] was very perplexed in himself what the vision which he had seen might mean, behold, the men who were sent by [[people/Cornelius|Cornelius]], having made inquiry for [[people/Simon_9|Simon]]'s house, stood before the gate, ^17

and called and asked whether [[people/Simon|Simon]], who was surnamed [[people/Simon|Peter]], was lodging there. ^18

While [[people/Simon|Peter]] was pondering the vision, the Spirit said to him, "Behold, three{Reading from TR and NU. MT omits "three"} men seek you. ^19

But arise, get down, and go with them, doubting nothing; for I have sent them." ^20

[[people/Simon|Peter]] went down to the men, and said, "Behold, I am he whom you seek. Why have you come?" ^21

They said, "[[people/Cornelius|Cornelius]], a centurion, a righteous man and one who fears [[people/YHVH|God]], and well spoken of by all the nation of the Jews, was directed by a holy angel to invite you to his house, and to listen to what you say." ^22

So he called them in and lodged them.  On the next day Peter arose and went out with them, and some of the brothers from Joppa accompanied him. ^23

On the next day they entered into Caesarea.  [[people/Cornelius|Cornelius]] was waiting for them, having called together his relatives and his near friends. ^24

When it happened that [[people/Simon|Peter]] entered, [[people/Cornelius|Cornelius]] met him, fell down at his feet, and worshiped him. ^25

But [[people/Simon|Peter]] raised him up, saying, "Stand up!  I myself am also a man." ^26

As he talked with him, he went in and found many gathered together. ^27

He said to them, "You yourselves know how it is an unlawful thing for a man who is a Jew to join himself or come to one of another nation, but [[people/YHVH|God]] has shown me that I shouldn't call any man unholy or unclean. ^28

Therefore also I came without complaint when I was sent for. I ask therefore, why did you send for me?" ^29

[[people/Cornelius|Cornelius]] said, "Four days ago, I was fasting until this hour, and at the ninth hour,{3:00 P. M.} I prayed in my house, and behold, a man stood before me in bright clothing, ^30

and said, '[[people/Cornelius|Cornelius]], your prayer is heard, and your gifts to the needy are remembered in the sight of [[people/YHVH|God]]. ^31

Send therefore to Joppa, and summon [[people/Simon|Simon]], who is surnamed [[people/Simon|Peter]]. He lodges in the house of [[people/Simon_9|Simon]] a tanner, by the seaside. When he comes, he will speak to you.' ^32

Therefore I sent to you at once, and it was good of you to come. Now therefore we are all here present in the sight of [[people/YHVH|God]] to hear all things that have been commanded you by God." ^33

[[people/Simon|Peter]] opened his mouth and said, "Truly I perceive that [[people/YHVH|God]] doesn't show favoritism; ^34

but in every nation he who fears him and works righteousness is acceptable to him. ^35

The word which he sent to the children of Israel, preaching good news of peace by [[people/YHVH|Jesus Christ]]--he is [[people/YHVH|Lord]] of all-- ^36

that spoken word you yourselves know, which was proclaimed throughout all Judea, beginning from Galilee, after the baptism which [[people/John|John]] preached; ^37

even [[people/YHVH|Jesus of Nazareth]], how [[people/YHVH_2|God]] anointed him with the Holy Spirit and with power, who went about doing good and healing all who were oppressed by [[people/Satan|the devil]], for God was with him. ^38

We are witnesses of everything he did both in the country of the Jews, and in Jerusalem; whom they also{TR omits "also"} killed, hanging him on a tree. ^39

[[people/YHVH|God]] raised him up the third day, and gave him to be revealed, ^40

not to all the people, but to witnesses who were chosen before by [[people/YHVH|God]], to us, who ate and drank with him after he rose from the dead. ^41

He charged us to preach to the people and to testify that this is he who is appointed by [[people/YHVH|God]] as [[people/YHVH|the Judge]] of the living and the dead. ^42

All the prophets testify about him, that through his name everyone who believes in him will receive remission of sins." ^43

While [[people/Simon|Peter]] was still speaking these words, the Holy Spirit fell on all those who heard the word. ^44

They of the circumcision who believed were amazed, as many as came with [[people/Simon|Peter]], because the gift of the Holy Spirit was also poured out on the nations. ^45

For they heard them speaking in other languages and magnifying [[people/YHVH|God]]. Then [[people/Simon|Peter]] answered, ^46

"Can any man forbid the water, that these who have received the Holy Spirit as well as we should not be baptized?" ^47

He commanded them to be baptized in the name of [[people/YHVH|Jesus Christ]]. Then they asked him to stay some days. ^48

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