---
type: person
person_id: YHVH_1
---
# YHVH 



## Relationships
 - [[books/Genesis/Genesis 2#^7|Genesis 2:7]]: Creator of [[Adam|Adam]] 
 - [[books/Genesis/Genesis 26#^24|Genesis 26:24]]: master of [[Abram|Abram]] 
 - [[books/Genesis/Genesis 38#^7|Genesis 38:7]]: killer of [[Er|Er]] 
 - [[books/Genesis/Genesis 38#^9|Genesis 38:9]]: killer of [[Onan|Onan]] 
 - [[books/Numbers/Numbers 12#^7|Numbers 12:7]]: master of [[Moses|Moses]] 
 - [[books/Numbers/Numbers 14#^24|Numbers 14:24]]: master of [[Caleb|Caleb]] 
 - [[books/Joshua/Joshua 5#^14|Joshua 5:14]]: king of [[the captain of the host of the LORD|the captain of the host of the LORD]] 
 - [[books/2 Samuel/2 Samuel 3#^18|2 Samuel 3:18]]: master of [[David|David]] 
 - [[books/Job/Job 1#^8|Job 1:8]]: master of [[Job|Job]] 
 - [[books/Isaiah/Isaiah 20#^3|Isaiah 20:3]]: master of [[Isaiah|Isaiah]] 
 - [[books/Isaiah/Isaiah 22#^20|Isaiah 22:20]]: master of [[Eliakim|Eliakim]] 
 - [[books/Isaiah/Isaiah 41#^8|Isaiah 41:8]]: master of [[Jacob|Jacob]] 
 - [[books/Jeremiah/Jeremiah 25#^9|Jeremiah 25:9]]: master of [[Nebuchadnezzar|Nebuchadnezzar]] 
 - [[books/Matthew/Matthew 1#^16|Matthew 1:16]]: born by of [[Mary|Mary]] 
 - [[books/Matthew/Matthew 10#^2|Matthew 10:2]]: rabbi of [[Simon|Simon Barjona]] 
 - [[books/Matthew/Matthew 10#^2|Matthew 10:2]]: rabbi of [[Andrew|Andrew]] 
 - [[books/Matthew/Matthew 10#^2|Matthew 10:2]]: rabbi of [[James|James]] 
 - [[books/Matthew/Matthew 10#^2|Matthew 10:2]]: rabbi of [[John_2|John]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: rabbi of [[Philip|Philip]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: rabbi of [[Bartholomew|Bartholomew]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: rabbi of [[Thomas|Thomas]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: rabbi of [[Matthew|Matthew]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: rabbi of [[James_2|James]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: rabbi of [[Thaddaeus|Thaddaeus]] 
 - [[books/Matthew/Matthew 10#^4|Matthew 10:4]]: rabbi of [[Simon_2|Simon]] 
 - [[books/Matthew/Matthew 10#^4|Matthew 10:4]]: rabbi of [[Judas|Judas Iscariot]] 
 - [[books/Matthew/Matthew 10#^2|Matthew 10:2]]: master of [[Simon|Simon Barjona]] 
 - [[books/Matthew/Matthew 10#^2|Matthew 10:2]]: master of [[Andrew|Andrew]] 
 - [[books/Matthew/Matthew 10#^2|Matthew 10:2]]: master of [[James|James]] 
 - [[books/Matthew/Matthew 10#^2|Matthew 10:2]]: master of [[John_2|John]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: master of [[Philip|Philip]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: master of [[Bartholomew|Bartholomew]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: master of [[Thomas|Thomas]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: master of [[Matthew|Matthew]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: master of [[James_2|James]] 
 - [[books/Matthew/Matthew 10#^3|Matthew 10:3]]: master of [[Thaddaeus|Thaddaeus]] 
 - [[books/Matthew/Matthew 10#^4|Matthew 10:4]]: master of [[Simon_2|Simon]] 
 - [[books/Matthew/Matthew 10#^4|Matthew 10:4]]: master of [[Judas|Judas Iscariot]] 
 - [[books/Matthew/Matthew 13#^55|Matthew 13:55]]: brother of [[James_3|James]] 
 - [[books/Matthew/Matthew 13#^55|Matthew 13:55]]: brother of [[Joseph_7|Joseph]] 
 - [[books/Matthew/Matthew 13#^55|Matthew 13:55]]: brother of [[Simon_3|Simon]] 
 - [[books/Matthew/Matthew 13#^55|Matthew 13:55]]: brother of [[Judas_2|Judas]] 
 - [[books/Matthew/Matthew 27#^57|Matthew 27:57]]: rabbi of [[Joseph_8|Joseph]] 
 - [[books/Luke/Luke 8#^3|Luke 8:3]]: client of [[Joanna|Joanna]] 
 - [[books/Luke/Luke 8#^3|Luke 8:3]]: client of [[Susanna|Susanna]] 


```dataviewjs
const currentPath = dv.current().file.path;
const chapters = dv.pages().where(p => p.type === "chapter");
let results = [];

for (let p of chapters) {
    // Load the actual text content of the chapter file
    const content = await dv.io.load(p.file.path);
    const lines = content.split('\n');

    // Find the line that links to the current file
    const matchingLine = lines.find(line => line.includes(`[[${currentPath.replace('.md', '')}`) || line.includes(`${p.file.outlinks.find(ol => ol.path === currentPath)?.display}]]`));

    if (matchingLine) {
        // Extract the anchor (the block ID after the ^)
        const anchorMatch = matchingLine.match(/\^(\d+)/);
        const anchor = anchorMatch ? anchorMatch[1] : "";
        
        // Construct display: "Exodus 2:5"
        const display = `${p.book} ${p.chapter}${anchor ? ":" + anchor : ""}`;
        
        // Link to the block: [[Exodus 2#^5|Exodus 2:5]]
        results.push(dv.fileLink(`${p.file.name}#^${anchor}`, false, display));
    }
}

dv.header(2, 'Mention in verses:')
if (results.length > 0) {
    dv.list(results);
} else {
	dv.paragraph('No verses found')
}
```