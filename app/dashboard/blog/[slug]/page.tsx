import Cards from "@/components/Cards";
const BASE_API = process.env.NEXT_PUBLIC_API_URL

// function to get detail post by id
async function fetchDetailPost(id:string) {
    const data = await fetch (`${BASE_API}posts/${id}`)
    const post = await data.json();
    return post;
}

export default async function Blog (
    {
        params
    }:
    {
        params: Promise<{slug: string}>}) {
    // destructuring slug from params (1,2,3)
    const {slug} = await params
    const post = await fetchDetailPost(slug)
    return (
        <div className="text-black p-2 gap-2">
            <h2>Blog page {slug}</h2>
            <Cards
                key={post.id}
                userId={post.userId}
                id={post.id}
                title={post.title}
                body={post.body}
            />
        </div>
    )
}