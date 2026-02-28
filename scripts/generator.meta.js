import { id } from './utils.js';
const defaultMap = (row) => row;

export const meta = [
  {
    name: 'moc',
    filename: () => `Holy Bible`,
    query: `
      select json_group_array(json_object(
        'name', book_name,
        'chapters', b.chapter_count,
        'verses', b.verse_count ,
        'id', b.book_id,
        'sequence', b.christian_sequence,
        'code', b.usx_code,
        'writer_id', b.writer_id,
        'writer_name', TRIM(p.person_name  || ' ' || p.surname ),
        'written_start', b.written_start_date ,
        'written_end', b.written_end_date 
      )) books
      from Book b 
      join Person p on p.person_id=b.writer_id 
      order by b.christian_sequence 
    `,
    map: (row) => ({
      ...row,
      books: JSON.parse(row.books || '[]').map((book) => ({
        ...book,
        id: id(book.id),
        writer_id: id(book.writer_id),
      })),
    }),
  },
  {
    name: 'chapter',
    filename: (row) => `books/${row.book_name}/${row.book_name} ${row.chapter}`,
    query: `
    select
      x.*,
      (
            SELECT json_group_array(json_object(
              'verse', CAST(ap2.verse AS INTEGER),
              'text', ap2.world_english_bible_web,
              'references', (
                SELECT json_group_array(json_object(
                  'id', pv.person_id,
                  'label', pv.person_label
                ))
                from Reference r
                left join PersonVerse pv on pv.reference_id=r.reference_id
                where r.book_id=ap2.book_id
                and r.chapter=ap2.chapter
                and r.verse=ap2.verse
              )
            ))
            from AlamoPolyglot ap2
            where ap2.book_id=x.book_id and x.chapter=ap2.chapter
            order by CAST(ap2.verse AS INTEGER)
        ) as verses
    from (
      select
        ap.book_id, ap.book_name, ap.chapter, b.usx_code
      from AlamoPolyglot ap
      join Book b on b.book_id=ap.book_id
      group by 1,3
      order by CAST(ap.id AS INTEGER)
    )x
    `,
    map: (row) => ({
      ...row,
      verses: JSON.parse(row.verses || '[]').map((verse) => {
        const references = (verse.references || []).map((reference) => ({
          id: id(reference.id),
          label: reference.label?.replace(/G-d/g, 'God'),
        }));

        // Replace with placeholders first
        let text = verse.text;
        const placeholders = {};
        references.forEach((reference, index) => {
          const placeholder = `__PLACEHOLDER_${index}__`;
          placeholders[placeholder] =
            `[[people/${reference.id}|${reference.label}]]`;
          text = text.replace(
            new RegExp(`\\b${reference.label}\\b`),
            placeholder
          );
        });

        // Replace placeholders with actual links
        Object.entries(placeholders).forEach(([placeholder, link]) => {
          text = text.replace(placeholder, link);
        });

        return {
          ...verse,
          text,
        };
      }),
    }),
  },
  {
    name: 'book',
    filename: (row) => `books/${row.book_name}/${row.book_name}`,
    query: `SELECT
        b.book_id, b.usx_code,
        p.person_id as author_id, p.person_name as author_name,
        b.book_name,
        b.hebrew_name, b.hebrew_meaning,
        b.greek_name, b.greek_transliteration, b.greek_transliteration,
        b.chapter_count, b.verse_count,
        b.christian_sequence,
        b.written_start_date, b.written_end_date
    FROM Book b
    LEFT JOIN Person p ON b.writer_id=p.person_id
    `,
    map: (row) => ({
      ...row,
      written_start_date:
        row.written_start_date > 0
          ? `${row.written_start_date} AD`
          : `${-row.written_start_date} BC`,
      written_end_date:
        row.written_end_date > 0
          ? `${row.written_end_date} AD`
          : `${-row.written_end_date} BC`,
    }),
  },
  {
    name: 'person',
    filename: (row) => `people/${id(row.person_id)}`,
    query: `SELECT
        *,
        (
            SELECT json_group_array(json_object(
              'english_label', english_label,
              'hebrew_label', hebrew_label,
              'hebrew_label_transliterated ', hebrew_label_transliterated ,
              'hebrew_label_meaning', hebrew_label_meaning,
              'greek_label', greek_label,
              'greek_label_transliterated ', greek_label_transliterated ,
              'greek_label_meaning', greek_label_meaning,
              'label_reference_id', label_reference_id,
              'by_god',  "label-given_by_god"
          ))
            FROM PersonLabel pl
            WHERE pl.person_id = p.person_id
            and pl.label_type='proper name'
        ) AS labels_json,
        (
            SELECT json_group_array(json_object(
            	'type', pr.relationship_type,
            	'category', pr.relationship_category,
            	'reference_id', pr.reference_id,
            	'person_id', pr.person_id_2,
            	'name', p2.person_name,
            	'surname', p2.surname
            ))
            from PersonRelationship pr
            join Person p2 on p2.person_id = pr.person_id_2
            where pr.person_id_1=p.person_id
        ) as relation_json
    FROM Person p;`,
    map: (row) => ({
      ...row,
      filename: id(row.filename),
      aliases: JSON.parse(row.labels_json || '[]').map((label) => ({
        ...label,
        english_label: label.english_label.replace(/G-d/g, 'God'),
      })),
      relationships: JSON.parse(row.relation_json || '[]').map((relation) => ({
        ...relation,
        person_id: id(relation.person_id),
        fullname: [relation.name, relation.surname].filter(Boolean).join(' '),
      })),
    }),
  },
];
