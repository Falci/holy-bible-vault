---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 12
verses: 40
---
# 1 Chronicles 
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
## Chapter 12
Now these are those who came to [[people/David|David]] to Ziklag, while he yet kept himself close because of [[people/Saul|Saul]] the son of [[people/Kish|Kish]]; and they were among the mighty men, his helpers in war. ^1

They were armed with bows, and could use both the right hand and the left in slinging stones and in shooting arrows from the bow: they were of [[people/Saul|Saul]]'s brothers of [[people/Benjamin|Benjamin]]. ^2

The chief was [[people/Ahiezer_2|Ahiezer]]; then [[people/Joash_7|Joash]], the sons of [[people/Shemaah|Shemaah]] the Gibeathite, and [[people/Jeziel|Jeziel]], and [[people/Pelet_2|Pelet]], the sons of [[people/Azmaveth_2|Azmaveth]], and [[people/Beracah|Beracah]], and [[people/Jehu_5|Jehu]] the Anathothite, ^3

and [[people/Abishai|Ishmaiah]] the Gibeonite, a mighty man among the thirty, and over the thirty, and [[people/Jeremiah_3|Jeremiah]], and [[people/Jahaziel|Jahaziel]], and [[people/Johanan_4|Johanan]], and [[people/Jozabad|Jozabad]] the Gederathite, ^4

[[people/Eluzai|Eluzai]], and [[people/Jerimoth_2|Jerimoth]], and [[people/Bealiah|Bealiah]], and [[people/Shemariah|Shemariah]], and [[people/Shephatiah_3|Shephatiah]] the Haruphite, ^5

[[people/Elkanah_7|Elkanah]], and [[people/Isshiah_2|Isshiah]], and [[people/Azarel|Azarel]], and [[people/Joezer|Joezer]], and [[people/Jashobeam|Jashobeam]], the Korahites, ^6

and [[people/Joelah|Joelah]], and [[people/Zebadiah_3|Zebadiah]], the sons of [[people/Jeroham_4|Jeroham]] of Gedor. ^7

Of the Gadites there separated themselves to [[people/David|David]] to the stronghold in the wilderness, mighty men of valor, men trained for war, that could handle shield and spear; whose faces were like the faces of lions, and they were as swift as the roes on the mountains; ^8

[[people/Ezer_4|Ezer]] the chief, [[people/Obadiah_6|Obadiah]] the second, [[people/Eliab_4|Eliab]] the third, ^9

[[people/Mishmannah|Mishmannah]] the fourth, [[people/Jeremiah_4|Jeremiah]] the fifth, ^10

[[people/Attai_2|Attai]] the sixth, [[people/Eliel_6|Eliel]] the seventh, ^11

[[people/Johanan_5|Johanan]] the eighth, [[people/Elzabad|Elzabad]] the ninth, ^12

[[people/Jeremiah_5|Jeremiah]] the tenth, [[people/Machbannai|Machbannai]] the eleventh. ^13

These of the sons of [[people/Gad|Gad]] were captains of the army: he who was least was equal to one hundred, and the greatest to one thousand. ^14

These are those who went over the Jordan in the first month, when it had overflowed all its banks; and they put to flight all them of the valleys, both toward the east, and toward the west. ^15

There came of the children of [[people/Benjamin|Benjamin]] and [[people/Judah|Judah]] to the stronghold to [[people/David|David]]. ^16

[[people/David|David]] went out to meet them, and answered them, If you be come peaceably to me to help me, my heart shall be knit to you; but if [you be come] to betray me to my adversaries, seeing there is no wrong in my hands, the God of our fathers look thereon, and rebuke it. ^17

Then the Spirit came on [[people/Amasa|Amasai]], who was chief of the thirty, [and he said], "We are yours, [[people/David|David]], and on your side, you son of [[people/Jesse|Jesse]]:  peace, peace be to you, and peace be to your helpers; for your [[people/YHVH|God]] helps you."  Then David received them, and made them captains of the band. ^18

Of Manasseh also there fell away some to [[people/David|David]], when he came with the Philistines against [[people/Saul|Saul]] to battle: but they didn't help them; for the lords of the Philistines sent him away after consultation, saying, He will fall away to his master Saul to the jeopardy of our heads. ^19

As he went to Ziklag, there fell to him of Manasseh, [[people/Adnah|Adnah]], and [[people/Jozabad_2|Jozabad]], and [[people/Jediael_2|Jediael]], and [[people/Michael_6|Michael]], and [[people/Jozabad_3|Jozabad]], and [[people/Elihu_2|Elihu]], and [[people/Zillethai_2|Zillethai]], captains of thousands who were of Manasseh. ^20

They helped [[people/David|David]] against the band of rovers:  for they were all mighty men of valor, and were captains in the army. ^21

For from day to day men came to [[people/David|David]] to help him, until there was a great army, like the army of [[people/YHVH|God]]. ^22

These are the numbers of the heads of those who were armed for war, who came to [[people/David|David]] to Hebron, to turn the kingdom of [[people/Saul|Saul]] to him, according to the word of Yahweh. ^23

The children of [[people/Judah|Judah]] who bore shield and spear were six thousand and eight hundred, armed for war. ^24

Of the children of [[people/Simeon|Simeon]], mighty men of valor for the war, seven thousand and one hundred. ^25

Of the children of [[people/Levi|Levi]] four thousand and six hundred. ^26

[[people/Jehoiada|Jehoiada]] was the leader of [the house of] Aaron; and with him were three thousand and seven hundred, ^27

and [[people/Zadok|Zadok]], a young man mighty of valor, and of his father's house twenty-two captains. ^28

Of the children of [[people/Benjamin|Benjamin]], the brothers of [[people/Saul|Saul]], three thousand: for hitherto the greatest part of them had kept their allegiance to the house of Saul. ^29

Of the children of [[people/Ephraim|Ephraim]] twenty thousand eight hundred, mighty men of valor, famous men in their fathers' houses. ^30

Of the half-tribe of Manasseh eighteen thousand, who were mentioned by name, to come and make [[people/David|David]] king. ^31

Of the children of [[people/Issachar|Issachar]], men who had understanding of the times, to know what Israel ought to do, the heads of them were two hundred; and all their brothers were at their commandment. ^32

Of Zebulun, such as were able to go out in the army, who could set the battle in array, with all manner of instruments of war, fifty thousand, and who could order [the battle array, and were] not of double heart. ^33

Of Naphtali one thousand captains, and with them with shield and spear thirty-seven thousand. ^34

Of the Danites who could set the battle in array, twenty-eight thousand six hundred. ^35

Of Asher, such as were able to go out in the army, who could set the battle in array, forty thousand. ^36

On the other side of the Jordan, of the Reubenites, and the Gadites, and of the half-tribe of Manasseh, with all manner of instruments of war for the battle, one hundred twenty thousand. ^37

All these being men of war, who could order the battle array, came with a perfect heart to Hebron, to make [[people/David|David]] king over all Israel:  and all the rest also of Israel were of one heart to make David king. ^38

They were there with [[people/David|David]] three days, eating and drinking; for their brothers had made preparation for them. ^39

Moreover those who were near to them, [even] as far as Issachar and Zebulun and Naphtali, brought bread on donkeys, and on camels, and on mules, and on oxen, food of meal, cakes of figs, and clusters of raisins, and wine, and oil, and oxen, and sheep in abundance:  for there was joy in Israel. ^40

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