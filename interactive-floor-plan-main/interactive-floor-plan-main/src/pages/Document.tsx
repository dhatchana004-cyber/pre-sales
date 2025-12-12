import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

const Document = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Document Management</h2>
          <Button>Upload Document</Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <FileText className="w-12 h-12 text-primary mb-3" />
            <h3 className="font-semibold mb-1">Sale Agreement Template</h3>
            <p className="text-sm text-muted-foreground">Last modified: 2 days ago</p>
          </Card>
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <FileText className="w-12 h-12 text-primary mb-3" />
            <h3 className="font-semibold mb-1">Property Brochure</h3>
            <p className="text-sm text-muted-foreground">Last modified: 1 week ago</p>
          </Card>
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <FileText className="w-12 h-12 text-primary mb-3" />
            <h3 className="font-semibold mb-1">KYC Documents</h3>
            <p className="text-sm text-muted-foreground">Last modified: 3 days ago</p>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Document;
