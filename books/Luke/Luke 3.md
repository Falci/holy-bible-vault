---
type: chapter
book: Luke 
book_id: 42 
chapter: 3
verses: 38
---
# Luke 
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
## Chapter 3
Now in the fifteenth year of the reign of [[people/Caesar|Tiberius Caesar]], [[people/Pilate|Pontius Pilate]] being governor of Judea, and [[people/Herod_2|Herod]] being tetrarch of Galilee, and his brother [[people/Philip_2|Philip]] tetrarch of the region of Ituraea and Trachonitis, and [[people/Lysanias|Lysanias]] tetrarch of Abilene, ^1

in the high priesthood of [[people/Annas|Annas]] and [[people/Caiaphas|Caiaphas]], the word of [[people/YHVH|God]] came to [[people/John|John]], the son of [[people/Zacharias|Zacharias]], in the wilderness. ^2

He came into all the region around the Jordan, preaching the baptism of repentance for remission of sins. ^3

As it is written in the book of the words of [[people/Isaiah|Isaiah]] the prophet, "The voice of one crying in the wilderness, 'Make ready the way of the Lord.  Make his paths straight. ^4

Every valley will be filled.  Every mountain and hill will be brought low.  The crooked will become straight, and the rough ways smooth. ^5

All flesh will see [[people/YHVH|God]]'s salvation.'"{Isaiah 40:3-5} ^6

He said therefore to the multitudes who went out to be baptized by him, "You offspring of vipers, who warned you to flee from the wrath to come? ^7

Bring forth therefore fruits worthy of repentance, and don't begin to say among yourselves, 'We have [[people/Abram|Abraham]] for our father;' for I tell you that [[people/YHVH|God]] is able to raise up children to Abraham from these stones! ^8

Even now the axe also lies at the root of the trees. Every tree therefore that doesn't bring forth good fruit is cut down, and thrown into the fire." ^9

The multitudes asked him, "What then must we do?" ^10

He answered them, "He who has two coats, let him give to him who has none.  He who has food, let him do likewise." ^11

Tax collectors also came to be baptized, and they said to him, "Teacher, what must we do?" ^12

He said to them, "Collect no more than that which is appointed to you." ^13

Soldiers also asked him, saying, "What about us?  What must we do?" He said to them, "Extort from no one by violence, neither accuse anyone wrongfully.  Be content with your wages." ^14

As the people were in expectation, and all men reasoned in their hearts concerning [[people/John|John]], whether perhaps he was the [[people/YHVH|Christ]], ^15

[[people/John|John]] answered them all, "I indeed baptize you with water, but he comes who is mightier than I, the latchet of whose sandals I am not worthy to loosen.  He will baptize you in the Holy Spirit and fire, ^16

whose fan is in his hand, and he will thoroughly cleanse his threshing floor, and will gather the wheat into his barn; but he will burn up the chaff with unquenchable fire." ^17

Then with many other exhortations he preached good news to the people, ^18

but [[people/Herod_2|Herod]] the tetrarch, being reproved by him for [[people/Herodias|Herodias]], his brother's{TR reads "brother Philip's" instead of "brother's"} wife, and for all the evil things which Herod had done, ^19

added this also to them all, that he shut up [[people/John|John]] in prison. ^20

Now it happened, when all the people were baptized, [[people/YHVH|Jesus]] also had been baptized, and was praying. The sky was opened, ^21

and the Holy Spirit descended in a bodily form as a dove on him; and a voice came out of the sky, saying "You are my beloved Son. In you I am well pleased." ^22

[[people/YHVH|Jesus]] himself, when he began to teach, was about thirty years old, being the son (as was supposed) of [[people/Joseph_6|Joseph]], the son of Heli, ^23

the son of [[people/Matthat|Matthat]], the son of [[people/Levi_2|Levi]], the son of [[people/Melchi|Melchi]], the son of [[people/Jannai|Jannai]], the son of [[people/Joseph_9|Joseph]], ^24

the son of [[people/Mattathias|Mattathias]], the son of [[people/Amos_2|Amos]], the son of [[people/Nahum_2|Nahum]], the son of Esli, the son of [[people/Naggai|Naggai]], ^25

the son of [[people/Maath|Maath]], the son of [[people/Mattathias_2|Mattathias]], the son of [[people/Semein|Semein]], the son of Joseph, the son of Judah, ^26

the son of [[people/Joanan|Joanan]], the son of [[people/Rhesa|Rhesa]], the son of [[people/Zerubbabel_3|Zerubbabel]], the son of [[people/Shealtiel_3|Shealtiel]], the son of [[people/Neri|Neri]], ^27

the son of [[people/Melchi_2|Melchi]], the son of [[people/Addi|Addi]], the son of [[people/Cosam|Cosam]], the son of Elmodam, the son of [[people/Er_3|Er]], ^28

the son of Jose, the son of [[people/Eliezer_9|Eliezer]], the son of [[people/Jorim|Jorim]], the son of [[people/Matthat_2|Matthat]], the son of [[people/Levi_3|Levi]], ^29

the son of [[people/Simeon_3|Simeon]], the son of [[people/Judah_5|Judah]], the son of [[people/Joseph_10|Joseph]], the son of Jonan, the son of [[people/Eliakim_5|Eliakim]], ^30

the son of [[people/Melea|Melea]], the son of Menan, the son of [[people/Mattatha|Mattatha]], the son of [[people/Nathan|Nathan]], the son of [[people/David|David]], ^31

the son of [[people/Jesse|Jesse]], the son of [[people/Obed|Obed]], the son of [[people/Boaz|Boaz]], the son of [[people/Salmon|Salmon]], the son of [[people/Nahshon|Nahshon]], ^32

the son of [[people/Amminadab|Amminadab]], the son of Aram,{NU reads "[[people/Admin|Admin]], the son of Arni" instead of "Aram"} the son of [[people/Hezron_2|Hezron]], the son of [[people/Perez|Perez]], the son of [[people/Judah|Judah]], ^33

the son of [[people/Jacob|Jacob]], the son of [[people/Isaac|Isaac]], the son of [[people/Abram|Abraham]], the son of [[people/Terah|Terah]], the son of [[people/Nahor|Nahor]], ^34

the son of [[people/Serug|Serug]], the son of [[people/Reu|Reu]], the son of [[people/Peleg|Peleg]], the son of Eber, the son of Shelah, ^35

the son of [[people/Cainan|Cainan]], the son of [[people/Arpachshad|Arphaxad]], the son of [[people/Shem|Shem]], the son of [[people/Noah|Noah]], the son of Lamech, ^36

the son of [[people/Methuselah|Methuselah]], the son of [[people/Enoch_2|Enoch]], the son of [[people/Jared|Jared]], the son of Mahalaleel, the son of Cainan, ^37

the son of Enos, the son of [[people/Seth|Seth]], the son of [[people/Adam|Adam]], the son of [[people/YHVH|God]]. ^38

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