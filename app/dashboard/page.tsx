import Link from "next/link";
import { PostResponse } from "../../lib/types/posts";
import Cards from "@/components/Cards";

export default async function Dashboard() {
  // fetching api here
  const BASE_API = process.env.NEXT_PUBLIC_API_URL;
  const data = await fetch(`${BASE_API}posts`);
  const posts: PostResponse[] = await data.json();
  
  return (
    <div className="bg-zinc-50 grid grid-cols-4 p-2 gap-2">
      {posts.map((post, index) => (
        <Link key={index} href={`dashboard/blog/${post.id}`}>
          <Cards
            key={post.id}
            userId={post.userId}
            id={post.id}
            title={post.title}
            body={post.body}
          />
        </Link>
      ))}
    </div>
  );
}
