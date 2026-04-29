const CommentPreview = ({ comment }) => (
    <div className="comment-preview" style={{ marginTop: '15px', padding: '10px', background: '#f9f9f9', borderRadius: '10px', borderLeft: '4px solid #93b5f7' }}>
        <p style={{ fontSize: '12px', color: '#333', fontStyle: 'italic', margin: 0 }}>
            <strong>{comment.user}:</strong> "{comment.text}"
        </p>
    </div>
);
export default CommentPreview;