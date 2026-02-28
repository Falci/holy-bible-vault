---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 13
verses: 31
---
# Nehemiah 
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
On that day they read in the book of [[people/Moses|Moses]] in the audience of the people; and therein was found written, that an Ammonite and a Moabite should not enter into the assembly of [[people/YHVH|God]] forever, ^1

because they didn't meet the children of [[people/Jacob|Israel]] with bread and with water, but hired [[people/Balaam|Balaam]] against them, to curse them: however our [[people/YHVH|God]] turned the curse into a blessing. ^2

It came to pass, when they had heard the law, that they separated from Israel all the mixed multitude. ^3

Now before this, [[people/Eliashib_7|Eliashib]] the priest, who was appointed over the chambers of the house of our [[people/YHVH|God]], being allied to [[people/Tobiah_2|Tobiah]], ^4

had prepared for him a great chamber, where before they laid the meal offerings, the frankincense, and the vessels, and the tithes of the grain, the new wine, and the oil, which were given by commandment to the Levites, and the singers, and the porters; and the wave offerings for the priests. ^5

But in all this [time] I was not at Jerusalem; for in the two and thirtieth year of [[people/Artaxerxes|Artaxerxes]] king of Babylon I went to the king: and after certain days asked I leave of the king, ^6

and I came to Jerusalem, and understood the evil that [[people/Eliashib_7|Eliashib]] had done for [[people/Tobiah_2|Tobiah]], in preparing him a chamber in the courts of the house of [[people/YHVH|God]]. ^7

It grieved me sore:  therefore I cast forth all the household stuff of [[people/Tobiah_2|Tobiah]] out of the chamber. ^8

Then I commanded, and they cleansed the chambers: and there brought I again the vessels of the house of [[people/YHVH|God]], with the meal offerings and the frankincense. ^9

I perceived that the portions of the Levites had not been given them; so that the Levites and the singers, who did the work, were fled everyone to his field. ^10

Then contended I with the rulers, and said, Why is the house of [[people/YHVH|God]] forsaken?  I gathered them together, and set them in their place. ^11

Then brought all Judah the tithe of the grain and the new wine and the oil to the treasuries. ^12

I made treasurers over the treasuries, [[people/Shelemiah_4|Shelemiah]] the priest, and [[people/Zadok_6|Zadok]] the scribe, and of the Levites, [[people/Pedaiah_5|Pedaiah]]:  and next to them was [[people/Hanan_7|Hanan]] the son of [[people/Zaccur_6|Zaccur]], the son of [[people/Mattaniah_10|Mattaniah]]; for they were counted faithful, and their business was to distribute to their brothers. ^13

Remember me, my [[people/YHVH|God]], concerning this, and don't wipe out my good deeds that I have done for the house of my God, and for the observances of it. ^14

In those days saw I in Judah some men treading winepresses on the Sabbath, and bringing in sheaves, and lading donkeys [therewith]; as also wine, grapes, and figs, and all manner of burdens, which they brought into Jerusalem on the Sabbath day: and I testified [against them] in the day in which they sold food. ^15

There lived men of Tyre also therein, who brought in fish, and all manner of wares, and sold on the Sabbath to the children of Judah, and in Jerusalem. ^16

Then I contended with the nobles of Judah, and said to them, What evil thing is this that you do, and profane the Sabbath day? ^17

Didn't your fathers do thus, and did not our [[people/YHVH|God]] bring all this evil on us, and on this city? yet you bring more wrath on Israel by profaning the Sabbath. ^18

It came to pass that, when the gates of Jerusalem began to be dark before the Sabbath, I commanded that the doors should be shut, and commanded that they should not be opened until after the Sabbath:  and some of my servants set I over the gates, that there should no burden be brought in on the Sabbath day. ^19

So the merchants and sellers of all kind of wares lodged outside of Jerusalem once or twice. ^20

Then I testified against them, and said to them, Why lodge you about the wall? if you do so again, I will lay hands on you. From that time forth came they no more on the Sabbath. ^21

I commanded the Levites that they should purify themselves, and that they should come and keep the gates, to sanctify the Sabbath day.  Remember to me, my [[people/YHVH|God]], this also, and spare me according to the greatness of your loving kindness. ^22

In those days also saw I the Jews who had married women of Ashdod, of Ammon, [and] of Moab: ^23

and their children spoke half in the speech of Ashdod, and could not speak in the Jews' language, but according to the language of each people. ^24

I contended with them, and cursed them, and struck certain of them, and plucked off their hair, and made them swear by [[people/YHVH|God]], [saying], You shall not give your daughters to their sons, nor take their daughters for your sons, or for yourselves. ^25

Did not [[people/Solomon|Solomon]] king of Israel sin by these things? yet among many nations was there no king like him, and he was beloved of his [[people/YHVH|God]], and God made him king over all Israel: nevertheless even him did foreign women cause to sin. ^26

Shall we then listen to you to do all this great evil, to trespass against our [[people/YHVH|God]] in marrying foreign women? ^27

One of the sons of [[people/Joiada_3|Joiada]], the son of [[people/Eliashib_7|Eliashib]] the high priest, was son-in-law to [[people/Sanballat|Sanballat]] the Horonite:  therefore I chased him from me. ^28

Remember them, my [[people/YHVH|God]], because they have defiled the priesthood, and the covenant of the priesthood, and of the Levites. ^29

Thus cleansed I them from all foreigners, and appointed charges for the priests and for the Levites, everyone in his work; ^30

and for the wood offering, at times appointed, and for the first fruits.  Remember me, my [[people/YHVH|God]], for good. ^31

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