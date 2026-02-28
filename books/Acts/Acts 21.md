---
type: chapter
book: Acts 
book_id: 44 
chapter: 21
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
## Chapter 21
When it happened that we had parted from them and had set sail, we came with a straight course to Cos, and the next day to Rhodes, and from there to Patara. ^1

Having found a ship crossing over to Phoenicia, we went aboard, and set sail. ^2

When we had come in sight of Cyprus, leaving it on the left hand, we sailed to Syria, and landed at Tyre, for there the ship was to unload her cargo. ^3

Having found disciples, we stayed there seven days. These said to [[people/Saul_2|Paul]] through the Spirit, that he should not go up to Jerusalem. ^4

When it happened that we had accomplished the days, we departed and went on our journey.  They all, with wives and children, brought us on our way until we were out of the city. Kneeling down on the beach, we prayed. ^5

After saying goodbye to each other, we went on board the ship, and they returned home again. ^6

When we had finished the voyage from Tyre, we arrived at Ptolemais. We greeted the brothers, and stayed with them one day. ^7

On the next day, we, who were Paul's companions, departed, and came to Caesarea.  We entered into the house of [[people/Philip_3|Philip]] the evangelist, who was one of the seven, and stayed with him. ^8

Now this man had four virgin daughters who prophesied. ^9

As we stayed there some days, a certain prophet named [[people/Agabus|Agabus]] came down from Judea. ^10

Coming to us, and taking [[people/Saul_2|Paul]]'s belt, he bound his own feet and hands, and said, "Thus says the Holy Spirit:  'So will the Jews at Jerusalem bind the man who owns this belt, and will deliver him into the hands of the Gentiles.'" ^11

When we heard these things, both we and they of that place begged him not to go up to Jerusalem. ^12

Then [[people/Saul_2|Paul]] answered, "What are you doing, weeping and breaking my heart?  For I am ready not only to be bound, but also to die at Jerusalem for the name of the [[people/YHVH|Lord Jesus]]." ^13

When he would not be persuaded, we ceased, saying, "The [[people/YHVH|Lord]]'s will be done." ^14

After these days we took up our baggage and went up to Jerusalem. ^15

Some of the disciples from Caesarea also went with us, bringing one [[people/Mnason|Mnason]] of Cyprus, an early disciple, with whom we would stay. ^16

When we had come to Jerusalem, the brothers received us gladly. ^17

The day following, [[people/Saul_2|Paul]] went in with us to [[people/James|James]]; and all the elders were present. ^18

When he had greeted them, he reported one by one the things which [[people/YHVH|God]] had worked among the Gentiles through his ministry. ^19

They, when they heard it, glorified [[people/YHVH|God]].  They said to him, "You see, brother, how many thousands there are among the Jews of those who have believed, and they are all zealous for the law. ^20

They have been informed about you, that you teach all the Jews who are among the Gentiles to forsake [[people/Moses|Moses]], telling them not to circumcise their children neither to walk after the customs. ^21

What then?  The assembly must certainly meet, for they will hear that you have come. ^22

Therefore do what we tell you.  We have four men who have taken a vow. ^23

Take them, and purify yourself with them, and pay their expenses for them, that they may shave their heads. Then all will know that there is no truth in the things that they have been informed about you, but that you yourself also walk keeping the law. ^24

But concerning the Gentiles who believe, we have written our decision that they should observe no such thing, except that they should keep themselves from food offered to idols, from blood, from strangled things, and from sexual immorality." ^25

Then [[people/Saul_2|Paul]] took the men, and the next day, purified himself and went with them into the temple, declaring the fulfillment of the days of purification, until the offering was offered for every one of them. ^26

When the seven days were almost completed, the Jews from Asia, when they saw him in the temple, stirred up all the multitude and laid hands on him, ^27

crying out, "Men of Israel, help!  This is the man who teaches all men everywhere against the people, and the law, and this place. Moreover, he also brought Greeks into the temple, and has defiled this holy place!" ^28

For they had seen [[people/Trophimus|Trophimus]], the Ephesian, with him in the city, and they supposed that [[people/Saul_2|Paul]] had brought him into the temple. ^29

All the city was moved, and the people ran together. They seized [[people/Saul_2|Paul]] and dragged him out of the temple. Immediately the doors were shut. ^30

As they were trying to kill him, news came up to the commanding officer of the regiment that all Jerusalem was in an uproar. ^31

Immediately he took soldiers and centurions, and ran down to them. They, when they saw the chief captain and the soldiers, stopped beating [[people/Saul_2|Paul]]. ^32

Then the commanding officer came near, arrested him, commanded him to be bound with two chains, and inquired who he was and what he had done. ^33

Some shouted one thing, and some another, among the crowd. When he couldn't find out the truth because of the noise, he commanded him to be brought into the barracks. ^34

When he came to the stairs, it happened that he was carried by the soldiers because of the violence of the crowd; ^35

for the multitude of the people followed after, crying out, "Away with him!" ^36

As [[people/Saul_2|Paul]] was about to be brought into the barracks, he asked the commanding officer, "May I speak to you?" He said, "Do you know Greek? ^37

Aren't you then the Egyptian, who before these days stirred up to sedition and led out into the wilderness the four thousand men of the Assassins?" ^38

But [[people/Saul_2|Paul]] said, "I am a Jew, from Tarsus in Cilicia, a citizen of no insignificant city.  I beg you, allow me to speak to the people." ^39

When he had given him permission, [[people/Saul_2|Paul]], standing on the stairs, beckoned with his hand to the people.  When there was a great silence, he spoke to them in the Hebrew language, saying, ^40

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