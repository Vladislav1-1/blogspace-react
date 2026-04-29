import AuthorInfo from './AuthorInfo';
import TagList from './TagList';
import CommentPreview from './CommentPreview';
import { parseMarkdown } from '../../utils/blogUtils';

const PostCard = ({ post }) => (
    <article className="speaker-card" style={{ background: '#fff', color: '#000', padding: '25px', borderRadius: '25px', textAlign: 'left', border: '1px solid #ddd' }}>
        <AuthorInfo author={post.author} />
        <h4 style={{ fontFamily: 'var(--font-header)', fontSize: '20px', marginBottom: '10px' }}>{post.title}</h4>
        <p 
        style={{ fontSize: '14px', color: '#444', lineHeight: '1.5' }}
        dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }}
        >{ }</p>
        <TagList tags={post.tags} />
        <CommentPreview comment={post.comment} />
        <div style={{ marginTop: '15px', fontSize: '11px', opacity: 0.5 }}>{post.date}</div>
    </article>
);
export default PostCard;