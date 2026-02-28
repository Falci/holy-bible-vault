---
type: chapter
book: Judges 
book_id: 7 
chapter: 9
verses: 57
---
# Judges 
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
## Chapter 9
[[people/Abimelech_2|Abimelech]] the son of [[people/Gideon|Jerubbaal]] went to Shechem to his mother's brothers, and spoke with them, and with all the family of the house of his mother's father, saying, ^1

Please speak in the ears of all the men of Shechem, Whether is better for you, that all the sons of [[people/Gideon|Jerubbaal]], who are seventy persons, rule over you, or that one rule over you? Remember also that I am your bone and your flesh. ^2

His mother's brothers spoke of him in the ears of all the men of Shechem all these words:  and their hearts inclined to follow [[people/Abimelech_2|Abimelech]]; for they said, He is our brother. ^3

They gave him seventy [pieces] of silver out of the house of Baal Berith, with which [[people/Abimelech_2|Abimelech]] hired vain and light fellows, who followed him. ^4

He went to his father's house at Ophrah, and killed his brothers the sons of [[people/Gideon|Jerubbaal]], being seventy persons, on one stone: but [[people/Jotham|Jotham]] the youngest son of Jerubbaal was left; for he hid himself. ^5

All the men of Shechem assembled themselves together, and all the house of Millo, and went and made [[people/Abimelech_2|Abimelech]] king, by the oak of the pillar that was in Shechem. ^6

When they told it to [[people/Jotham|Jotham]], he went and stood on the top of Mount Gerizim, and lifted up his voice, and cried, and said to them, Listen to me, you men of Shechem, that [[people/YHVH|God]] may listen to you. ^7

The trees went forth on a time to anoint a king over them; and they said to the olive tree, Reign you over us. ^8

But the olive tree said to them, Should I leave my fatness, with which by me they honor [[people/YHVH|God]] and man, and go to wave back and forth over the trees? ^9

The trees said to the fig tree, Come you, and reign over us. ^10

But the fig tree said to them, Should I leave my sweetness, and my good fruit, and go to wave back and forth over the trees? ^11

The trees said to the vine, Come you, and reign over us. ^12

The vine said to them, Should I leave my new wine, which cheers [[people/YHVH|God]] and man, and go to wave back and forth over the trees? ^13

Then said all the trees to the bramble, Come you, and reign over us. ^14

The bramble said to the trees, If in truth you anoint me king over you, then come and take refuge in my shade; and if not, let fire come out of the bramble, and devour the cedars of Lebanon. ^15

Now therefore, if you have dealt truly and righteously, in that you have made [[people/Abimelech_2|Abimelech]] king, and if you have dealt well with [[people/Gideon|Jerubbaal]] and his house, and have done to him according to the deserving of his hands ^16

(for my father fought for you, and adventured his life, and delivered you out of the hand of Midian: ^17

and you are risen up against my father's house this day, and have slain his sons, seventy persons, on one stone, and have made [[people/Abimelech_2|Abimelech]], the son of his female servant, king over the men of Shechem, because he is your brother); ^18

if you then have dealt truly and righteously with [[people/Gideon|Jerubbaal]] and with his house this day, then rejoice you in [[people/Abimelech_2|Abimelech]], and let him also rejoice in you: ^19

but if not, let fire come out from [[people/Abimelech_2|Abimelech]], and devour the men of Shechem, and the house of Millo; and let fire come out from the men of Shechem, and from the house of Millo, and devour Abimelech. ^20

[[people/Jotham|Jotham]] ran away, and fled, and went to Beer, and lived there, for fear of [[people/Abimelech_2|Abimelech]] his brother. ^21

[[people/Abimelech_2|Abimelech]] was prince over Israel three years. ^22

[[people/YHVH|God]] sent an evil spirit between [[people/Abimelech_2|Abimelech]] and the men of Shechem; and the men of Shechem dealt treacherously with Abimelech: ^23

that the violence done to the seventy sons of [[people/Gideon|Jerubbaal]] might come, and that their blood might be laid on [[people/Abimelech_2|Abimelech]] their brother, who killed them, and on the men of Shechem, who strengthened his hands to kill his brothers. ^24

The men of Shechem set an ambush for him on the tops of the mountains, and they robbed all who came along that way by them: and it was told [[people/Abimelech_2|Abimelech]]. ^25

[[people/Gaal|Gaal]] the son of [[people/Ebed|Ebed]] came with his brothers, and went over to Shechem; and the men of Shechem put their trust in him. ^26

They went out into the field, and gathered their vineyards, and trod [the grapes], and held festival, and went into the house of their god, and did eat and drink, and cursed [[people/Abimelech_2|Abimelech]]. ^27

[[people/Gaal|Gaal]] the son of [[people/Ebed|Ebed]] said, Who is [[people/Abimelech_2|Abimelech]], and who is [[people/Shechem|Shechem]], that we should serve him?  Isn't he the son of [[people/Gideon|Jerubbaal]]? and [[people/Zebul|Zebul]] his officer? serve you the men of [[people/Hamor|Hamor]] the father of Shechem: but why should we serve him? ^28

Would that this people were under my hand! then would I remove [[people/Abimelech_2|Abimelech]].  He said to Abimelech, Increase your army, and come out. ^29

When [[people/Zebul|Zebul]] the ruler of the city heard the words of [[people/Gaal|Gaal]] the son of [[people/Ebed|Ebed]], his anger was kindled. ^30

He sent messengers to [[people/Abimelech_2|Abimelech]] craftily, saying, Behold, [[people/Gaal|Gaal]] the son of [[people/Ebed|Ebed]] and his brothers are come to Shechem; and behold, they constrain the city [to take part] against you. ^31

Now therefore, up by night, you and the people who are with you, and lie in wait in the field: ^32

and it shall be, that in the morning, as soon as the sun is up, you shall rise early, and rush on the city; and behold, when he and the people who are with him come out against you, then may you do to them as you shall find occasion. ^33

[[people/Abimelech_2|Abimelech]] rose up, and all the people who were with him, by night, and they laid wait against Shechem in four companies. ^34

[[people/Gaal|Gaal]] the son of [[people/Ebed|Ebed]] went out, and stood in the entrance of the gate of the city:  and [[people/Abimelech_2|Abimelech]] rose up, and the people who were with him, from the ambush. ^35

When [[people/Gaal|Gaal]] saw the people, he said to [[people/Zebul|Zebul]], Behold, there come people down from the tops of the mountains.  Zebul said to him, You see the shadow of the mountains as if they were men. ^36

[[people/Gaal|Gaal]] spoke again and said, Behold, there come people down by the middle of the land, and one company comes by the way of the oak of Meonenim. ^37

Then said [[people/Zebul|Zebul]] to him, Where is now your mouth, that you said, Who is [[people/Abimelech_2|Abimelech]], that we should serve him? is not this the people that you have despised? go out now, I pray, and fight with them. ^38

[[people/Gaal|Gaal]] went out before the men of Shechem, and fought with [[people/Abimelech_2|Abimelech]]. ^39

[[people/Abimelech_2|Abimelech]] chased him, and he fled before him, and there fell many wounded, even to the entrance of the gate. ^40

[[people/Abimelech_2|Abimelech]] lived at Arumah:  and [[people/Zebul|Zebul]] drove out [[people/Gaal|Gaal]] and his brothers, that they should not dwell in Shechem. ^41

It happened on the next day, that the people went out into the field; and they told [[people/Abimelech_2|Abimelech]]. ^42

He took the people, and divided them into three companies, and laid wait in the field; and he looked, and behold, the people came forth out of the city; He rose up against them, and struck them. ^43

[[people/Abimelech_2|Abimelech]], and the companies that were with him, rushed forward, and stood in the entrance of the gate of the city: and the two companies rushed on all who were in the field, and struck them. ^44

[[people/Abimelech_2|Abimelech]] fought against the city all that day; and he took the city, and killed the people who were therein: and he beat down the city, and sowed it with salt. ^45

When all the men of the tower of Shechem heard of it, they entered into the stronghold of the house of Elberith. ^46

It was told [[people/Abimelech_2|Abimelech]] that all the men of the tower of Shechem were gathered together. ^47

[[people/Abimelech_2|Abimelech]] got him up to Mount Zalmon, he and all the people who were with him; and Abimelech took an axe in his hand, and cut down a bough from the trees, and took it up, and laid it on his shoulder:  and he said to the people who were with him, What you have seen me do, make haste, and do as I have done. ^48

All the people likewise cut down every man his bough, and followed [[people/Abimelech_2|Abimelech]], and put them to the stronghold, and set the stronghold on fire on them; so that all the men of the tower of Shechem died also, about a thousand men and women. ^49

Then went [[people/Abimelech_2|Abimelech]] to Thebez, and encamped against Thebez, and took it. ^50

But there was a strong tower within the city, and there fled all the men and women, and all they of the city, and shut themselves in, and got them up to the roof of the tower. ^51

[[people/Abimelech_2|Abimelech]] came to the tower, and fought against it, and drew near to the door of the tower to burn it with fire. ^52

A certain woman cast an upper millstone on [[people/Abimelech_2|Abimelech]]'s head, and broke his skull. ^53

Then he called hastily to the young man his armor bearer, and said to him, Draw your sword, and kill me, that men not say of me, A woman killed him.  His young man thrust him through, and he died. ^54

When the men of Israel saw that [[people/Abimelech_2|Abimelech]] was dead, they departed every man to his place. ^55

Thus [[people/YHVH|God]] requited the wickedness of [[people/Abimelech_2|Abimelech]], which he did to his father, in killing his seventy brothers; ^56

and all the wickedness of the men of Shechem did [[people/YHVH|God]] requite on their heads:  and on them came the curse of [[people/Jotham|Jotham]] the son of [[people/Gideon|Jerubbaal]]. ^57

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