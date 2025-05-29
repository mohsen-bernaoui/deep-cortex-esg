

import type React from "react";

import { useDrag, useDrop } from "react-dnd";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GripVertical, X } from "lucide-react";
import { useReportStore } from "@/lib/report-store";

interface DraggableReportItemProps {
  item: any;
  index: number;
  children: React.ReactNode;
}

const ItemType = "REPORT_ITEM";

export function DraggableReportItem({
  item,
  index,
  children,
}: DraggableReportItemProps) {
  const { removeFromReport, reorderReport } = useReportStore();

  const [{ isDragging }, drag, dragPreview] = useDrag({
    type: ItemType,
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: ItemType,
    hover: (draggedItem: { index: number }) => {
      if (draggedItem.index !== index) {
        reorderReport(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  return (
    <div
      ref={(node) => dragPreview(drop(node))}
      className={isDragging ? "opacity-50" : ""}
    >
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg font-medium">{item.title}</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              ref={drag}
              variant="ghost"
              size="sm"
              className="cursor-move"
            >
              <GripVertical className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => removeFromReport(item.id)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  );
}
