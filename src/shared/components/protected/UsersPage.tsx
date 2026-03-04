import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { PlusIcon } from "lucide-react";
import { Link } from "react-router-dom";
import AvatarInitials from "../AvatarInitials";
import { Badge } from "@/components/ui/badge";
import { users } from "@/dummyData";
import { toWordCapital } from "@/shared/utils/utils";

const UsersPage = () => {
  return (
    <>
      <div className="flex justify-end">
        <Button asChild>
          <Link to={`/admin/users`}>
            <PlusIcon /> Add User
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent>
          <ItemGroup>
            {users.map((user) => (
              <Item variant={"outline"} key={user.id}>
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
    </>
  );
};

export default UsersPage;
