import React from 'react'
import { useState } from 'react'
import type { Comment } from '../types'
import { addComment } from '../api'
import './CommentForm.css'

interface Props {
    onAdd: (c: Comment) => void;
}

function CommentForm( { onAdd } : Props ) {
    const [text, setText] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;

        const newComment: Omit<Comment, "id"> = {
            author: "Admin",
            text,
            date: new Date().toISOString(),
            likes: 0,
            image: "",
        }

        const res = await addComment(newComment)
        onAdd(res.data);
        setText("")
    }
    
    return (
        <form className="comment-form" onSubmit={handleSubmit}>
            <textarea
                className="comment-textarea"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a comment..."
                required
            />
            <button 
                type="submit" 
                className="submit-button"
                disabled={!text.trim()}
            >
                Add Comment
            </button>
        </form>
    )
}

export default CommentForm
