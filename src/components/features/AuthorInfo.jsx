const AuthorInfo = ({ author }) => (
    <div className="author-info" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
        <img src={author.avatar} alt={author.name} style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid #93b5f7' }} />
        <div>
            <h5 style={{ margin: 0, color: '#000' }}>{author.name}</h5>
            <small style={{ color: '#666', fontSize: '10px' }}>{author.job}</small>
        </div>
    </div>
);
export default AuthorInfo;