import { useState } from 'react'
import type { Comment } from '../types'
import { updateComment, deleteComment } from '../api'
import './CommentItem.css'

interface Props {
    comment: Comment;
    onUpdate: (c: Comment) => void;
    onDelete: (id: number) => void;
}

function CommentItem( { comment, onUpdate, onDelete } : Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(comment.text);

    const handleSave = async () => {
        const updated: Comment = { ...comment, text: newText };
        const res = await updateComment(comment.id, updated);
        onUpdate(res.data);
        setIsEditing(false);
    }

    const handleDelete = async () => {
        await deleteComment(comment.id);
        onDelete(comment.id);
    }

    return (
        <div className="comment">
            <div className="comment-header">
                {
                    comment.image && (
                        <img 
                            src={comment.image} 
                            alt={comment.author} 
                            className="comment-avatar"
                        />
                    )
                }
                <div className="author-info">
                    <strong className="comment-author">{comment.author}</strong>
                    <small className="comment-date">
                        {new Date(comment.date).toLocaleString()}
                    </small>
                </div>
            </div>

            <div className="comment-content">
                {
                    isEditing ? (
                        <textarea 
                            className="edit-textarea"
                            value={newText} 
                            onChange={(e) => setNewText(e.target.value)}
                            autoFocus
                        />
                    ) : (
                        <p className="comment-text">{comment.text}</p>
                    )
                }
            </div>

            <div className="comment-footer">
                <div className="likes-container">
                    <span className="like-icon">👍</span>
                    <span>{comment.likes}</span>
                </div>

                <div className="comment-actions">
                    {
                        isEditing ? (
                            <>
                                <button 
                                    onClick={handleSave}
                                    className="comment-button save-button"
                                >
                                    Save
                                </button>
                                <button 
                                    onClick={() => {
                                        setIsEditing(false);
                                        setNewText(comment.text);
                                    }}
                                    className="comment-button"
                                >
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="comment-button edit-button"
                            >
                                Edit
                            </button>
                        )
                    }
                    <button 
                        onClick={handleDelete}
                        className="comment-button delete-button"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CommentItem
