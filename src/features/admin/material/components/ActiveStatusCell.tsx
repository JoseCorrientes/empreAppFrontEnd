import { Switch } from "@/components/ui/switch";
import { useToggleMaterialStatus } from "../hooks/useMaterial";
import type { Material } from "../interfaces/material.interface";

export const ActiveStatusCell = ({ material }: { material: Material }) => {
  const { isPending, mutate } = useToggleMaterialStatus();

  return (
    <div className="flex items-center justify-center">
      <Switch
        checked={material.active}
        disabled={isPending}
        onCheckedChange={() => mutate(material._id)}
        className="cursor-pointer  data-[state=checked]:bg-black  data-[state=unchecked]:bg-slate-200 [&_span]:border-2 data-[state=checked]:[&_span]:border-black  data-[state=unchecked]:[&_span]:border-slate-200 disabled:opacity-60 disabled:cursor-not-allowed"
      />
    </div>
  );
};
