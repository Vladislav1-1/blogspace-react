import { slugify } from '../../utils/blogUtils';

const TagList = ({ tags }) => (
    <div className="tag-list" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '10px 0' }}>
        {tags.map(tag => (
            <a key={tag} href={`?tag=${slugify(tag)}`} style={{ background: '#f0f4ff', color: 'blue', padding: '4px 10px', borderRadius: '5px', fontSize: '10px', fontWeight: 'bold', textDecoration: 'none' }}>
                #{tag}
            </a>
        ))}
    </div>
);
export default TagList;