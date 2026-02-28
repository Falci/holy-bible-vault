---
type: person
person_id: Reuben_1
---
# Reuben 

## Tribe
Reuben


## Relationships
 - [[books/Genesis/Genesis 29#^32|Genesis 29:32]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 29#^32|Genesis 29:32]]: son of [[Leah|Leah]] 
 - [[books/Genesis/Genesis 29#^33|Genesis 29:33]]: brother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 29#^34|Genesis 29:34]]: brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 29#^35|Genesis 29:35]]: brother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^6|Genesis 30:6]]: half-brother of [[Dan|Dan]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: half-brother of [[Naphtali|Naphtali]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Gad|Gad]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Asher|Asher]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: brother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: brother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: half-brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 46#^9|Genesis 46:9]]: father of [[Hanoch_2|Hanoch]] 
 - [[books/Genesis/Genesis 46#^9|Genesis 46:9]]: father of [[Pallu|Pallu]] 
 - [[books/Genesis/Genesis 46#^9|Genesis 46:9]]: father of [[Hezron|Hezron]] 
 - [[books/Genesis/Genesis 46#^9|Genesis 46:9]]: father of [[Carmi|Carmi]] 
 - [[books/Numbers/Numbers 1#^5|Numbers 1:5]]: ancestor of [[Shedeur|Shedeur]] 
 - [[books/Numbers/Numbers 13#^4|Numbers 13:4]]: ancestor of [[Zaccur|Zaccur]] 
 - [[books/Numbers/Numbers 16#^1|Numbers 16:1]]: ancestor of [[Eliab_2|Eliab]] 
 - [[books/Numbers/Numbers 16#^1|Numbers 16:1]]: ancestor of [[Peleth|Peleth]] 
 - [[books/Joshua/Joshua 18#^17|Joshua 18:17]]: ancestor of [[Bohan|Bohan]] 
 - [[books/1 Chronicles/1 Chronicles 11#^42|1 Chronicles 11:42]]: ancestor of [[Shiza|Shiza]] 
 - [[books/1 Chronicles/1 Chronicles 27#^16|1 Chronicles 27:16]]: ancestor of [[Zichri_7|Zichri]] 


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