import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Leads = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Leads Management</h2>
          <Button>Add New Lead</Button>
        </div>
        <Card className="overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left py-4 px-6 font-semibold">Name</th>
                <th className="text-left py-4 px-6 font-semibold">Contact</th>
                <th className="text-left py-4 px-6 font-semibold">Status</th>
                <th className="text-left py-4 px-6 font-semibold">Interested In</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="py-4 px-6">John Doe</td>
                <td className="py-4 px-6">john@example.com</td>
                <td className="py-4 px-6">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Active</span>
                </td>
                <td className="py-4 px-6">3 BHK Apartment</td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>
    </Layout>
  );
};

export default Leads;
