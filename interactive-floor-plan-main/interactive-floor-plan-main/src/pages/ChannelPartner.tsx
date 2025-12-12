import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ChannelPartner = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Channel Partners</h2>
          <Button>Add Partner</Button>
        </div>
        <Card className="overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left py-4 px-6 font-semibold">Partner Name</th>
                <th className="text-left py-4 px-6 font-semibold">Contact Person</th>
                <th className="text-left py-4 px-6 font-semibold">Phone</th>
                <th className="text-left py-4 px-6 font-semibold">Total Deals</th>
                <th className="text-left py-4 px-6 font-semibold">Commission</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="py-4 px-6">ABC Realty</td>
                <td className="py-4 px-6">Rajesh Kumar</td>
                <td className="py-4 px-6">+91 98765 43210</td>
                <td className="py-4 px-6">12</td>
                <td className="py-4 px-6">₹2,50,000</td>
              </tr>
              <tr className="border-t">
                <td className="py-4 px-6">XYZ Properties</td>
                <td className="py-4 px-6">Priya Sharma</td>
                <td className="py-4 px-6">+91 98765 43211</td>
                <td className="py-4 px-6">8</td>
                <td className="py-4 px-6">₹1,80,000</td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>
    </Layout>
  );
};

export default ChannelPartner;
