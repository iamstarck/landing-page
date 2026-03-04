import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ItemMedia } from "@/components/ui/item";
import { ImageIcon, PlusIcon } from "lucide-react";
import { Link } from "react-router-dom";

const MediaPage = () => {
  return (
    <>
      <div className="flex justify-end">
        <Button asChild>
          <Link to={`/admin/media`}>
            <PlusIcon /> Upload Media
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <ItemMedia
                key={i}
                className="aspect-square bg-gray-200 rounded-lg hover:bg-gray-300 cursor-pointer overflow-hidden bg-cover"
              >
                <ImageIcon className="stroke-gray-400" size={48} />
              </ItemMedia>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default MediaPage;
