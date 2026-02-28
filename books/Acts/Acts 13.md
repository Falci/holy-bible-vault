---
type: chapter
book: Acts 
book_id: 44 
chapter: 13
verses: 52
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
## Chapter 13
Now in the assembly that was at Antioch there were some prophets and teachers:  [[people/Joseph_12|Barnabas]], [[people/Simeon_4|Simeon]] who was called [[people/Simeon_4|Niger]], [[people/Lucius|Lucius of Cyrene]], [[people/Manaen|Manaen]] the foster brother of [[people/Herod_2|Herod]] the tetrarch, and [[people/Saul_2|Saul]]. ^1

As they served the [[people/YHVH|Lord]] and fasted, the Holy Spirit said, "Separate [[people/Joseph_12|Barnabas]] and [[people/Saul_2|Saul]] for me, for the work to which I have called them." ^2

Then, when they had fasted and prayed and laid their hands on them, they sent them away. ^3

So, being sent out by the Holy Spirit, they went down to Seleucia. From there they sailed to Cyprus. ^4

When they were at Salamis, they proclaimed the word of [[people/YHVH|God]] in the Jewish synagogues.  They had also [[people/John_5|John]] as their attendant. ^5

When they had gone through the island to Paphos, they found a certain sorcerer, a false prophet, a Jew, whose name was Bar Jesus, ^6

who was with the proconsul, [[people/Sergius|Sergius Paulus]], a man of understanding. This man summoned [[people/Joseph_12|Barnabas]] and [[people/Saul_2|Saul]], and sought to hear the word of [[people/YHVH|God]]. ^7

But [[people/Bar-Jesus|Elymas]] the sorcerer (for so is his name by interpretation) withstood them, seeking to turn aside the proconsul from the faith. ^8

But [[people/Saul_2|Saul]], who is also called [[people/Saul_2|Paul]], filled with the Holy Spirit, fastened his eyes on him, ^9

and said, "Full of all deceit and all cunning, you son of the devil, you enemy of all righteousness, will you not cease to pervert the right ways of the [[people/YHVH|Lord]]? ^10

Now, behold, the hand of the [[people/YHVH|Lord]] is on you, and you will be blind, not seeing the sun for a season!" Immediately a mist and darkness fell on him.  He went around seeking someone to lead him by the hand. ^11

Then the proconsul, when he saw what was done, believed, being astonished at the teaching of the [[people/YHVH|Lord]]. ^12

Now [[people/Saul_2|Paul]] and his company set sail from Paphos, and came to Perga in Pamphylia.  [[people/John_5|John]] departed from them and returned to Jerusalem. ^13

But they, passing on from Perga, came to Antioch of Pisidia. They went into the synagogue on the Sabbath day, and sat down. ^14

After the reading of the law and the prophets, the rulers of the synagogue sent to them, saying, "Brothers, if you have any word of exhortation for the people, speak." ^15

[[people/Saul_2|Paul]] stood up, and beckoning with his hand said, "Men of Israel, and you who fear [[people/YHVH|God]], listen. ^16

The God of this people{TR, NU add "Israel"} chose our fathers, and exalted the people when they stayed as aliens in the land of Egypt, and with an uplifted arm, he led them out of it. ^17

For a period of about forty years he put up with them in the wilderness. ^18

When he had destroyed seven nations in the land of Canaan, he gave them their land for an inheritance, for about four hundred fifty years. ^19

After these things he gave them judges until [[people/Samuel_2|Samuel]] the prophet. ^20

Afterward they asked for a king, and [[people/YHVH|God]] gave to them [[people/Saul|Saul]] the son of [[people/Kish|Kish]], a man of the tribe of [[people/Benjamin|Benjamin]], for forty years. ^21

When he had removed him, he raised up [[people/David|David]] to be their king, to whom he also testified, 'I have found David the son of [[people/Jesse|Jesse]], a man after my heart, who will do all my will.' ^22

From this man's seed, [[people/YHVH|God]] has brought salvation{TR, NU read "a [[people/YHVH|Savior]], [[people/YHVH|Jesus]]" instead of "salvation"} to Israel according to his promise, ^23

before his coming, when [[people/John|John]] had first preached the baptism of repentance to Israel.{TR, NU read "to all the people of Israel" instead of "to Israel"} ^24

As [[people/John|John]] was fulfilling his course, he said, 'What do you suppose that I am?  I am not he.  But behold, one comes after me the sandals of whose feet I am not worthy to untie.' ^25

Brothers, children of the stock of [[people/Abram|Abraham]], and those among you who fear [[people/YHVH|God]], the word of this salvation is sent out to you. ^26

For those who dwell in Jerusalem, and their rulers, because they didn't know him, nor the voices of the prophets which are read every Sabbath, fulfilled them by condemning him. ^27

Though they found no cause for death, they still asked [[people/Pilate|Pilate]] to have him killed. ^28

When they had fulfilled all things that were written about him, they took him down from the tree, and laid him in a tomb. ^29

But [[people/YHVH|God]] raised him from the dead, ^30

and he was seen for many days by those who came up with him from Galilee to Jerusalem, who are his witnesses to the people. ^31

We bring you good news of the promise made to the fathers, ^32

that [[people/YHVH|God]] has fulfilled the same to us, their children, in that he raised up [[people/YHVH|Jesus]].  As it is also written in the second psalm, 'You are my [[people/YHVH|Son]].  Today I have become your father.'{Psalm 2:7} ^33

"Concerning that he raised him up from the dead, now no more to return to corruption, he has spoken thus:  'I will give you the holy and sure blessings of [[people/David|David]].'{Isaiah 55:3} ^34

Therefore he says also in another psalm, 'You will not allow your [[people/YHVH|Holy One]] to see decay.'{Psalm 16:10} ^35

For [[people/David|David]], after he had in his own generation served the counsel of [[people/YHVH|God]], fell asleep, and was laid with his fathers, and saw decay. ^36

But he whom [[people/YHVH|God]] raised up saw no decay. ^37

Be it known to you therefore, brothers{The word for "brothers" here and where the context allows may also be correctly translated "brothers and sisters" or "siblings."}, that through this man is proclaimed to you remission of sins, ^38

and by him everyone who believes is justified from all things, from which you could not be justified by the law of [[people/Moses|Moses]]. ^39

Beware therefore, lest that come on you which is spoken in the prophets: ^40

'Behold, you scoffers, and wonder, and perish; for I work a work in your days, a work which you will in no way believe, if one declares it to you.'"{Habakkuk 1:5} ^41

So when the Jews went out of the synagogue, the Gentiles begged that these words might be preached to them the next Sabbath. ^42

Now when the synagogue broke up, many of the Jews and of the devout proselytes followed [[people/Saul_2|Paul]] and [[people/Joseph_12|Barnabas]]; who, speaking to them, urged them to continue in the grace of [[people/YHVH|God]]. ^43

The next Sabbath almost the whole city was gathered together to hear the word of God. ^44

But when the Jews saw the multitudes, they were filled with jealousy, and contradicted the things which were spoken by [[people/Saul_2|Paul]], and blasphemed. ^45

[[people/Saul_2|Paul]] and [[people/Joseph_12|Barnabas]] spoke out boldly, and said, "It was necessary that [[people/YHVH|God]]'s word should be spoken to you first. Since indeed you thrust it from you, and judge yourselves unworthy of eternal life, behold, we turn to the Gentiles. ^46

For so has the [[people/YHVH|Lord]] commanded us, saying, 'I have set you as a light for the Gentiles, that you should bring salvation to the uttermost parts of the earth.'"{Isaiah 49:6} ^47

As the Gentiles heard this, they were glad, and glorified the word of God.  As many as were appointed to eternal life believed. ^48

The [[people/YHVH|Lord]]'s word was spread abroad throughout all the region. ^49

But the Jews stirred up the devout and prominent women and the chief men of the city, and stirred up a persecution against [[people/Saul_2|Paul]] and [[people/Joseph_12|Barnabas]], and threw them out of their borders. ^50

But they shook off the dust of their feet against them, and came to Iconium. ^51

The disciples were filled with joy with the Holy Spirit. ^52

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