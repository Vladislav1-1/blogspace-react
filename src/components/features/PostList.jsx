import PostCard from './PostCard';
const PostList = ({ posts }) => (
    <div className="api-grid">
        {posts.length > 0 ? posts.map(p => <PostCard key={p.id} post={p} />) : <p style={{color: '#fff'}}>Nothing found...</p>}
    </div>
);
export default PostList;