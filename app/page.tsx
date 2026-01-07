import { Button } from "@/components/ui/button";
import LoadingCard from "../components/Loading";
import CardClientList from "../components/CardClientList";
import { loadPost } from "@/lib/data/fetchPost";
import { ArrowUpIcon } from "lucide-react";

export default function Home() {
  return (
    <div>
      <h2>Home page</h2>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline" size="icon" className="rounded-full">
        <ArrowUpIcon />
      </Button>

      <div>
        <CardClientList loadPost={loadPost()} />
      </div>

      <LoadingCard />
    </div>
  );
}
