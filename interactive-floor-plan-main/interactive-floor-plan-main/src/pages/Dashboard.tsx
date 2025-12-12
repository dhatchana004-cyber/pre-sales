import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";

const Dashboard = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted-foreground">Total Leads</h3>
            <p className="text-3xl font-bold mt-2">248</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted-foreground">Active Quotations</h3>
            <p className="text-3xl font-bold mt-2">42</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted-foreground">Available Units</h3>
            <p className="text-3xl font-bold mt-2">12</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted-foreground">Channel Partners</h3>
            <p className="text-3xl font-bold mt-2">15</p>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
