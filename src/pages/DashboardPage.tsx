import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { posts, users } from "@/dummyData";
import AvatarInitials from "@/shared/components/AvatarInitials";
import { toWordCapital } from "@/shared/utils/utils";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { FileTextIcon, ImageIcon, LayoutDashboard } from "lucide-react";

const DashboardPage = () => {
  dayjs.extend(relativeTime);

  return (
    <>
      <section className="grid lg:grid-cols-4 max-md:grid-cols-2 lg:gap-8 max-md:gap-4">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="space-y-2">
                <CardDescription>Total Posts</CardDescription>
                <CardTitle className="text-3xl tracking-tight">500</CardTitle>
              </div>
              <div className="p-2 bg-chart-1 rounded-lg">
                <FileTextIcon size={30} className="stroke-background" />
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <p className="font-light text-primary">↑ 12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="space-y-2">
                <CardDescription>Total Users</CardDescription>
                <CardTitle className="text-3xl tracking-tight">856</CardTitle>
              </div>
              <div className="p-2 bg-chart-2 rounded-lg">
                <FileTextIcon size={30} className="stroke-background" />
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <p className="font-light text-primary">↑ 8% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="space-y-2">
                <CardDescription>Media Files</CardDescription>
                <CardTitle className="text-3xl tracking-tight">3,423</CardTitle>
              </div>
              <div className="p-2 bg-chart-3 rounded-lg">
                <ImageIcon size={30} className="stroke-foreground" />
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <p className="font-light text-primary">↑ 23% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="space-y-2">
                <CardDescription>Page Views</CardDescription>
                <CardTitle className="text-3xl tracking-tight">45,2K</CardTitle>
              </div>
              <div className="p-2 bg-chart-4 rounded-lg">
                <LayoutDashboard size={30} className="stroke-foreground" />
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <p className="font-light text-destructive">↓ 4% from last month</p>
          </CardContent>
        </Card>
      </section>

      <section className="flex max-md:flex-col w-full gap-8">
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-xl">Recent Posts</CardTitle>
            <CardAction>
              <Button>View All</Button>
            </CardAction>
          </CardHeader>

          <CardContent>
            <ItemGroup>
              {posts.map((post) => (
                <Item key={post.id}>
                  <ItemContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <ItemTitle className="text-base">
                          {post.title}
                        </ItemTitle>
                        <ItemDescription>
                          {dayjs(post.lastUpdated).fromNow()}
                        </ItemDescription>
                      </div>

                      <Badge
                        variant={
                          post.postStatus === "published"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {toWordCapital(post.postStatus)}
                      </Badge>
                    </div>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-xl">Recent Users</CardTitle>
            <CardAction>
              <Button>View All</Button>
            </CardAction>
          </CardHeader>

          <CardContent>
            <ItemGroup>
              {users.map((user) => (
                <Item key={user.id}>
                  <ItemMedia>
                    <AvatarInitials name={user.name} />
                  </ItemMedia>
                  <ItemContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <ItemTitle className="text-base">{user.name}</ItemTitle>
                        <ItemDescription>{user.email}</ItemDescription>
                      </div>
                      <Badge variant={"secondary"}>
                        {toWordCapital(user.role)}
                      </Badge>
                    </div>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </CardContent>
        </Card>
      </section>
    </>
  );
};

export default DashboardPage;
