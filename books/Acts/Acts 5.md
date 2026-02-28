---
type: chapter
book: Acts 
book_id: 44 
chapter: 5
verses: 42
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
## Chapter 5
But a certain man named [[people/Ananias|Ananias]], with [[people/Sapphira|Sapphira]], his wife, sold a possession, ^1

and kept back part of the price, his wife also being aware of it, and brought a certain part, and laid it at the apostles' feet. ^2

But [[people/Simon|Peter]] said, "[[people/Ananias|Ananias]], why has [[people/Satan|Satan]] filled your heart to lie to the Holy Spirit, and to keep back part of the price of the land? ^3

While you kept it, didn't it remain your own? After it was sold, wasn't it in your power? How is it that you have conceived this thing in your heart? You haven't lied to men, but to [[people/YHVH|God]]." ^4

[[people/Ananias|Ananias]], hearing these words, fell down and died. Great fear came on all who heard these things. ^5

The young men arose and wrapped him up, and they carried him out and buried him. ^6

About three hours later, his wife, not knowing what had happened, came in. ^7

[[people/Simon|Peter]] answered her, "Tell me whether you sold the land for so much." She said, "Yes, for so much." ^8

But [[people/Simon|Peter]] asked her, "How is it that you have agreed together to tempt the Spirit of the [[people/YHVH|Lord]]?  Behold, the feet of those who have buried your husband are at the door, and they will carry you out." ^9

She fell down immediately at his feet, and died. The young men came in and found her dead, and they carried her out and buried her by her husband. ^10

Great fear came on the whole assembly, and on all who heard these things. ^11

By the hands of the apostles many signs and wonders were done among the people.  They were all with one accord in [[people/Solomon|Solomon]]'s porch. ^12

None of the rest dared to join them, however the people honored them. ^13

More believers were added to the [[people/YHVH|Lord]], multitudes of both men and women. ^14

They even carried out the sick into the streets, and laid them on cots and mattresses, so that as [[people/Simon|Peter]] came by, at the least his shadow might overshadow some of them. ^15

Multitudes also came together from the cities around Jerusalem, bringing sick people, and those who were tormented by unclean spirits:  and they were all healed. ^16

But the high priest rose up, and all those who were with him (which is the sect of the Sadducees), and they were filled with jealousy, ^17

and laid hands on the apostles, and put them in public custody. ^18

But an angel of the [[people/YHVH|Lord]] opened the prison doors by night, and brought them out, and said, ^19

"Go stand and speak in the temple to the people all the words of this life." ^20

When they heard this, they entered into the temple about daybreak, and taught.  But the high priest came, and those who were with him, and called the council together, and all the senate of the children of Israel, and sent to the prison to have them brought. ^21

But the officers who came didn't find them in the prison. They returned and reported, ^22

"We found the prison shut and locked, and the guards standing before the doors, but when we opened them, we found no one inside!" ^23

Now when the high priest, the captain of the temple, and the chief priests heard these words, they were very perplexed about them and what might become of this. ^24

One came and told them, "Behold, the men whom you put in prison are in the temple, standing and teaching the people." ^25

Then the captain went with the officers, and brought them without violence, for they were afraid that the people might stone them. ^26

When they had brought them, they set them before the council. The high priest questioned them, ^27

saying, "Didn't we strictly charge you not to teach in this name? Behold, you have filled Jerusalem with your teaching, and intend to bring this man's blood on us." ^28

But [[people/Simon|Peter]] and the apostles answered, "We must obey [[people/YHVH|God]] rather than men. ^29

The [[people/YHVH|God]] of our fathers raised up [[people/YHVH|Jesus]], whom you killed, hanging him on a tree. ^30

[[people/YHVH|God]] exalted him with his right hand to be a [[people/YHVH|Prince]] and a [[people/YHVH|Savior]], to give repentance to Israel, and remission of sins. ^31

We are His witnesses of these things; and so also is the Holy Spirit, whom [[people/YHVH|God]] has given to those who obey him." ^32

But they, when they heard this, were cut to the heart, and determined to kill them. ^33

But one stood up in the council, a Pharisee named [[people/Gamaliel_2|Gamaliel]], a teacher of the law, honored by all the people, and commanded to put the apostles out for a little while. ^34

He said to them, "You men of Israel, be careful concerning these men, what you are about to do. ^35

For before these days [[people/Theudas|Theudas]] rose up, making himself out to be somebody; to whom a number of men, about four hundred, joined themselves:  who was slain; and all, as many as obeyed him, were dispersed, and came to nothing. ^36

After this man, [[people/Judas_3|Judas of Galilee]] rose up in the days of the enrollment, and drew away some people after him. He also perished, and all, as many as obeyed him, were scattered abroad. ^37

Now I tell you, withdraw from these men, and leave them alone. For if this counsel or this work is of men, it will be overthrown. ^38

But if it is of [[people/YHVH|God]], you will not be able to overthrow it, and you would be found even to be fighting against God!" ^39

They agreed with him.  Summoning the apostles, they beat them and charged them not to speak in the name of [[people/YHVH|Jesus]], and let them go. ^40

They therefore departed from the presence of the council, rejoicing that they were counted worthy to suffer dishonor for Jesus' name. ^41

Every day, in the temple and at home, they never stopped teaching and preaching Jesus, the Christ. ^42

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