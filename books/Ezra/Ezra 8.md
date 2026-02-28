---
type: chapter
book: Ezra 
book_id: 15 
chapter: 8
verses: 36
---
# Ezra 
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
## Chapter 8
Now these are the heads of their fathers' [houses], and this is the genealogy of those who went up with me from Babylon, in the reign of Artaxerxes the king: ^1

Of the sons of [[people/Phinehas|Phinehas]], [[people/Gershom_3|Gershom]].  Of the sons of [[people/Ithamar|Ithamar]], [[people/Daniel|Daniel]]. Of the sons of [[people/David|David]], [[people/Hattush|Hattush]]. ^2

Of the sons of [[people/Shecaniah_2|Shecaniah]], of the sons of [[people/Parosh|Parosh]], [[people/Zechariah_16|Zechariah]]; and with him were reckoned by genealogy of the males one hundred fifty. ^3

Of the sons of Pahathmoab, [[people/Eliehoenai_2|Eliehoenai]] the son of [[people/Zerahiah_2|Zerahiah]]; and with him two hundred males. ^4

Of the sons of [[people/Shecaniah_4|Shecaniah]], the son of [[people/Jahaziel_4|Jahaziel]]; and with him three hundred males. ^5

Of the sons of [[people/Adin|Adin]], [[people/Ebed_2|Ebed]] the son of [[people/Jonathan_8|Jonathan]]; and with him fifty males. ^6

Of the sons of [[people/Elam_4|Elam]], [[people/Jeshaiah_3|Jeshaiah]] the son of [[people/Athaliah_3|Athaliah]]; and with him seventy males. ^7

Of the sons of [[people/Shephatiah_5|Shephatiah]], [[people/Zebadiah_8|Zebadiah]] the son of [[people/Michael_8|Michael]]; and with him eighty males. ^8

Of the sons of [[people/Joab_3|Joab]], [[people/Obadiah_9|Obadiah]] the son of [[people/Jehiel_5|Jehiel]]; and with him two hundred and eighteen males. ^9

Of the sons of [[people/Shelomith_5|Shelomith]], the son of [[people/Josiphiah|Josiphiah]]; and with him one hundred sixty males. ^10

Of the sons of [[people/Bebai|Bebai]], Zechariah the son of [[people/Bebai|Bebai]]; and with him twenty-eight males. ^11

Of the sons of [[people/Azgad|Azgad]], [[people/Johanan_10|Johanan]] the son of [[people/Hakkatan|Hakkatan]]; and with him one hundred ten males. ^12

Of the sons of [[people/Adonikam|Adonikam]], [who were] the last; and these are their names:  [[people/Eliphelet_5|Eliphelet]], [[people/Jeuel_2|Jeuel]], and [[people/Shemaiah_13|Shemaiah]]; and with them sixty males. ^13

Of the sons of [[people/Bigvai|Bigvai]], [[people/Uthai_2|Uthai]] and [[people/Zabbud|Zabbud]]; and with them seventy males. ^14

I gathered them together to the river that runs to Ahava; and there we encamped three days:  and I viewed the people, and the priests, and found there none of the sons of Levi. ^15

Then sent I for [[people/Eliezer_7|Eliezer]], for [[people/Ariel_2|Ariel]], for [[people/Shemaiah_14|Shemaiah]], and for [[people/Elnathan_2|Elnathan]], and for [[people/Jarib|Jarib]], and for [[people/Elnathan_3|Elnathan]], and for [[people/Nathan_7|Nathan]], and for [[people/Zechariah_16|Zechariah]], and for [[people/Meshullam_8|Meshullam]], chief men; also for [[people/Joiarib|Joiarib]], and for [[people/Elnathan_4|Elnathan]], who were teachers. ^16

I sent them forth to [[people/Iddo_6|Iddo]] the chief at the place Casiphia; and I told them what they should tell Iddo, [and] his brothers the Nethinim, at the place Casiphia, that they should bring to us ministers for the house of our [[people/YHVH|God]]. ^17

According to the good hand of our [[people/YHVH|God]] on us they brought us a man of discretion, of the sons of [[people/Mahli|Mahli]], the son of [[people/Levi|Levi]], the son of [[people/Jacob|Israel]]; and [[people/Sherebiah|Sherebiah]], with his sons and his brothers, eighteen; ^18

and [[people/Hashabiah_4|Hashabiah]], and with him [[people/Jeshaiah_4|Jeshaiah]] of the sons of [[people/Merari|Merari]], his brothers and their sons, twenty; ^19

and of the Nethinim, whom [[people/David|David]] and the princes had given for the service of the Levites, two hundred and twenty Nethinim: all of them were mentioned by name. ^20

Then I proclaimed a fast there, at the river Ahava, that we might humble ourselves before our [[people/YHVH|God]], to seek of him a straight way for us, and for our little ones, and for all our substance. ^21

For I was ashamed to ask of the king a band of soldiers and horsemen to help us against the enemy in the way, because we had spoken to the king, saying, The hand of our [[people/YHVH|God]] is on all those who seek him, for good; but his power and his wrath is against all those who forsake him. ^22

So we fasted and begged our [[people/YHVH|God]] for this:  and he was entreated of us. ^23

Then I set apart twelve of the chiefs of the priests, even [[people/Sherebiah|Sherebiah]], [[people/Hashabiah_4|Hashabiah]], and ten of their brothers with them, ^24

and weighed to them the silver, and the gold, and the vessels, even the offering for the house of our [[people/YHVH|God]], which the king, and his counselors, and his princes, and all Israel there present, had offered: ^25

I weighed into their hand six hundred fifty talents of silver, and silver vessels one hundred talents; of gold one hundred talents; ^26

and twenty bowls of gold, of one thousand darics; and two vessels of fine bright brass, precious as gold. ^27

I said to them, You are holy to Yahweh, and the vessels are holy; and the silver and the gold are a freewill offering to Yahweh, the God of your fathers. ^28

Watch you, and keep them, until you weigh them before the chiefs of the priests and the Levites, and the princes of the fathers' [houses] of Israel, at Jerusalem, in the chambers of the house of Yahweh. ^29

So the priests and the Levites received the weight of the silver and the gold, and the vessels, to bring them to Jerusalem to the house of our [[people/YHVH|God]]. ^30

Then we departed from the river Ahava on the twelfth [day] of the first month, to go to Jerusalem:  and the hand of our [[people/YHVH|God]] was on us, and he delivered us from the hand of the enemy and the bandit by the way. ^31

We came to Jerusalem, and abode there three days. ^32

On the fourth day the silver and the gold and the vessels were weighed in the house of our [[people/YHVH|God]] into the hand of [[people/Meremoth|Meremoth]] the son of [[people/Uriah_2|Uriah]] the priest; and with him was [[people/Eleazar_6|Eleazar]] the son of [[people/Phinehas|Phinehas]]; and with them was [[people/Jozabad_5|Jozabad]] the son of [[people/Jeshua_3|Jeshua]], and [[people/Noadiah|Noadiah]] the son of [[people/Binnui|Binnui]], the Levite; ^33

the whole by number and by weight:  and all the weight was written at that time. ^34

The children of the captivity, who had come out of exile, offered burnt offerings to the [[people/YHVH|God of Israel]], twelve bulls for all Israel, ninety-six rams, seventy-seven lambs, and twelve male goats for a sin offering:  all this was a burnt offering to Yahweh. ^35

They delivered the king's commissions to the king's satraps, and to the governors beyond the River:  and they furthered the people and the house of [[people/YHVH|God]]. ^36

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