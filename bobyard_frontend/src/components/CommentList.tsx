import { useEffect, useState } from 'react'
import { getComments } from '../api'
import type { Comment } from '../types'
import CommentItem from './CommentItem'
import CommentForm from './CommentForm'
import './CommentList.css'

function CommentList() {
    const [comments, setComments] = useState<Comment[]>([]);

    useEffect(() => {
        fetchComments();
    }, [])

    const fetchComments = async () => {
        const res = await getComments();
        setComments(res.data);
    }

    const handleAdd = (newComment: Comment) => {
        setComments([newComment, ...comments]);
    }

    const handleUpdate = (updated: Comment) => {
        setComments(comments.map((c) => (c.id === updated.id ? updated : c)));
    }

    const handleDelete = (id: number) => {
        setComments(comments.filter((c) => c.id !== id));
    }

    return (
        <div className="comment-list-container">
            <h2 className="comment-list-title">Comments</h2>
            <CommentForm onAdd={handleAdd} />
            <div className="comments-container">
                {
                    comments.length > 0 ? (
                        comments.map((c) => (
                            <CommentItem
                                key={c.id}
                                comment={c}
                                onUpdate={handleUpdate}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <div className="no-comments">
                            No comments yet. Be the first to comment!
                        </div>
                    )
                }
            </div>
        </div>
    )
}

export default CommentList
