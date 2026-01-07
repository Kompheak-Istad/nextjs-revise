import { PostResponse } from "../lib/types/posts";

export default function PostCard({
    userId = 0,
    id = 0,
    title = "Default title",
    body = "Default Description"
}:PostResponse) {
    return (
        <div className="bg-amber-50 text-black">
            <h3 className="line-clamp-1 font-bold">{title}</h3>
            <p className="line-clamp-2">{body}</p>
            <p>{userId} | {id}</p>
        </div>
    )
}