---
type: person
person_id: Dan_1
---
# Dan 

## Tribe
Dan


## Relationships
 - [[books/Genesis/Genesis 30#^6|Genesis 30:6]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 30#^6|Genesis 30:6]]: son of [[Bilhah|Bilhah]] 
 - [[books/Genesis/Genesis 30#^6|Genesis 30:6]]: half-brother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 30#^6|Genesis 30:6]]: half-brother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 30#^6|Genesis 30:6]]: half-brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 30#^6|Genesis 30:6]]: half-brother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: brother of [[Naphtali|Naphtali]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Gad|Gad]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Asher|Asher]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: half-brother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: half-brother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: half-brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: half-brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 46#^23|Genesis 46:23]]: father of [[Hushim|Hushim]] 
 - [[books/Exodus/Exodus 31#^6|Exodus 31:6]]: ancestor of [[Ahisamach|Ahisamach]] 
 - [[books/Leviticus/Leviticus 24#^11|Leviticus 24:11]]: ancestor of [[Dibri|Dibri]] 
 - [[books/Numbers/Numbers 1#^12|Numbers 1:12]]: ancestor of [[Ammishaddai|Ammishaddai]] 
 - [[books/Numbers/Numbers 13#^12|Numbers 13:12]]: ancestor of [[Gemalli|Gemalli]] 
 - [[books/Numbers/Numbers 34#^22|Numbers 34:22]]: ancestor of [[Jogli|Jogli]] 
 - [[books/1 Chronicles/1 Chronicles 27#^22|1 Chronicles 27:22]]: ancestor of [[Jeroham_5|Jeroham]] 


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