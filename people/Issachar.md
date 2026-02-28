---
type: person
person_id: Issachar_1
---
# Issachar 

## Tribe
Issachar


## Relationships
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: son of [[Leah|Leah]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: brother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: brother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: brother of [[Judah|Judah]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: half-brother of [[Dan|Dan]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: half-brother of [[Naphtali|Naphtali]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: half-brother of [[Gad|Gad]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: half-brother of [[Asher|Asher]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: brother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: half-brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 46#^13|Genesis 46:13]]: father of [[Tola|Tola]] 
 - [[books/Genesis/Genesis 46#^13|Genesis 46:13]]: father of [[Puvvah|Puvvah]] 
 - [[books/Genesis/Genesis 46#^13|Genesis 46:13]]: father of [[Iob|Iob]] 
 - [[books/Genesis/Genesis 46#^13|Genesis 46:13]]: father of [[Shimron|Shimron]] 
 - [[books/Numbers/Numbers 1#^8|Numbers 1:8]]: ancestor of [[Zuar|Zuar]] 
 - [[books/Numbers/Numbers 13#^7|Numbers 13:7]]: ancestor of [[Joseph_2|Joseph]] 
 - [[books/Numbers/Numbers 34#^26|Numbers 34:26]]: ancestor of [[Azzan|Azzan]] 
 - [[books/Judges/Judges 10#^1|Judges 10:1]]: ancestor of [[Dodo|Dodo]] 
 - [[books/1 Kings/1 Kings 15#^27|1 Kings 15:27]]: ancestor of [[Ahijah_3|Ahijah]] 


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