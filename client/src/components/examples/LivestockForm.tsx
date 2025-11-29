import { LivestockForm } from "../LivestockForm";
import { InsertLivestock } from "@shared/schema";

export default function LivestockFormExample() {
  const handleSubmit = (data: InsertLivestock) => {
    console.log("Form submitted:", data);
  };

  return (
    <div className="p-4 max-w-4xl">
      <LivestockForm onSubmit={handleSubmit} />
    </div>
  );
}
