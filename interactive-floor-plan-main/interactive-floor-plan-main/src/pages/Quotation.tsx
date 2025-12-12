import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Quotation = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Quotations</h2>
          <Button>Create New Quotation</Button>
        </div>
        <Card className="overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left py-4 px-6 font-semibold">Quote ID</th>
                <th className="text-left py-4 px-6 font-semibold">Customer Name</th>
                <th className="text-left py-4 px-6 font-semibold">Unit</th>
                <th className="text-left py-4 px-6 font-semibold">Amount</th>
                <th className="text-left py-4 px-6 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="py-4 px-6">#Q-001</td>
                <td className="py-4 px-6">Jane Smith</td>
                <td className="py-4 px-6">Tower A - C-1001</td>
                <td className="py-4 px-6">₹85,00,000</td>
                <td className="py-4 px-6">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Pending</span>
                </td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>
    </Layout>
  );
};

export default Quotation;
