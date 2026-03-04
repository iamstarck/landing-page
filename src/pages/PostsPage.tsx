import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { posts } from "@/dummyData";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { PlusIcon } from "lucide-react";
import { Link } from "react-router-dom";

const PostsPage = () => {
  dayjs.extend(relativeTime);
  return (
    <>
      <>
        <div className="flex justify-end">
          <Button asChild>
            <Link to={`/admin/posts`}>
              <PlusIcon /> New Post
            </Link>
          </Button>
        </div>

        <Card>
          <CardContent>
            <ItemGroup>
              {posts.map((post) => (
                <Item variant={"outline"} key={post.id}>
                  <ItemContent>
                    <ItemTitle className="text-base">{post.title}</ItemTitle>
                    <ItemDescription>
                      {dayjs(post.lastUpdated).fromNow()}
                    </ItemDescription>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </CardContent>
        </Card>
      </>
    </>
  );
};

export default PostsPage;
