---
type: person
person_id: Judah_1
---
# Judah 

## Tribe
Judah


## Relationships
 - [[books/Genesis/Genesis 29#^35|Genesis 29:35]]: son of [[Jacob|Jacob]] 
 - [[books/Genesis/Genesis 29#^35|Genesis 29:35]]: son of [[Leah|Leah]] 
 - [[books/Genesis/Genesis 29#^35|Genesis 29:35]]: brother of [[Reuben|Reuben]] 
 - [[books/Genesis/Genesis 29#^35|Genesis 29:35]]: brother of [[Simeon|Simeon]] 
 - [[books/Genesis/Genesis 29#^35|Genesis 29:35]]: brother of [[Levi|Levi]] 
 - [[books/Genesis/Genesis 30#^6|Genesis 30:6]]: half-brother of [[Dan|Dan]] 
 - [[books/Genesis/Genesis 30#^7|Genesis 30:7]]: half-brother of [[Naphtali|Naphtali]] 
 - [[books/Genesis/Genesis 30#^11|Genesis 30:11]]: half-brother of [[Gad|Gad]] 
 - [[books/Genesis/Genesis 30#^13|Genesis 30:13]]: half-brother of [[Asher|Asher]] 
 - [[books/Genesis/Genesis 30#^18|Genesis 30:18]]: brother of [[Issachar|Issachar]] 
 - [[books/Genesis/Genesis 30#^19|Genesis 30:19]]: brother of [[Zebulun|Zebulun]] 
 - [[books/Genesis/Genesis 30#^21|Genesis 30:21]]: brother of [[Dinah|Dinah]] 
 - [[books/Genesis/Genesis 30#^23|Genesis 30:23]]: half-brother of [[Joseph|Joseph]] 
 - [[books/Genesis/Genesis 35#^17|Genesis 35:17]]: half-brother of [[Benjamin|Benjamin]] 
 - [[books/Genesis/Genesis 38#^3|Genesis 38:3]]: father of [[Er|Er]] 
 - [[books/Genesis/Genesis 38#^4|Genesis 38:4]]: father of [[Onan|Onan]] 
 - [[books/Genesis/Genesis 38#^5|Genesis 38:5]]: father of [[Shelah_2|Shelah]] 
 - [[books/Genesis/Genesis 38#^18|Genesis 38:18]]: concubinator of [[Tamar|Tamar]] 
 - [[books/Genesis/Genesis 38#^29|Genesis 38:29]]: father of [[Perez|Perez]] 
 - [[books/Genesis/Genesis 38#^30|Genesis 38:30]]: father of [[Zerah_3|Zerah]] 
 - [[books/Exodus/Exodus 31#^2|Exodus 31:2]]: ancestor of [[Hur|Hur]] 
 - [[books/Numbers/Numbers 13#^6|Numbers 13:6]]: ancestor of [[Jephunneh|Jephunneh]] 
 - [[books/1 Chronicles/1 Chronicles 4#^9|1 Chronicles 4:9]]: ancestor of [[Jabez|Jabez]] 
 - [[books/1 Chronicles/1 Chronicles 9#^5|1 Chronicles 9:5]]: ancestor of [[Asaiah_4|Asaiah]] 
 - [[books/Ezra/Ezra 1#^8|Ezra 1:8]]: ancestor of [[Sheshbazzar|Sheshbazzar]] 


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