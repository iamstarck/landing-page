import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";

const SettingsPage = () => {
  return (
    <Card>
      <CardContent>
        <ItemGroup>
          <Item>
            <ItemContent className="space-y-4">
              <div>
                <ItemTitle className="text-base">General Settings</ItemTitle>
                <ItemDescription className="font-light">
                  Configure basic site settings.
                </ItemDescription>
              </div>
              <ItemActions>
                <Button variant={"outline"}>Edit Settings</Button>
              </ItemActions>
            </ItemContent>
          </Item>

          <Separator />
          <Item>
            <ItemContent className="space-y-4">
              <div>
                <ItemTitle className="text-base">Security</ItemTitle>
                <ItemDescription className="font-light">
                  Manage security and authentication settings.
                </ItemDescription>
              </div>
              <ItemActions>
                <Button variant={"outline"}>Configure Security</Button>
              </ItemActions>
            </ItemContent>
          </Item>
        </ItemGroup>
      </CardContent>
    </Card>
  );
};

export default SettingsPage;
