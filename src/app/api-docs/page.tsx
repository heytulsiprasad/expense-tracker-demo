import dynamic from "next/dynamic";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const SwaggerConfig = dynamic(() => import("./swagger-config"), {
  ssr: false,
});

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">API Documentation</h1>
              <p className="text-gray-600">
                Explore and test the Expense Tracker API endpoints using Supabase REST API
              </p>
            </div>
            <div className="hidden md:block">
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  v1.0.0
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  REST API
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <SwaggerConfig />
        </div>
      </div>

      <style jsx global>{`
        .swagger-ui .topbar {
          display: none;
        }
        .swagger-ui {
          font-family: inherit;
        }
        .swagger-ui .info .title {
          font-size: 2rem;
          font-weight: 700;
        }
        .swagger-ui .scheme-container {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          padding: 1rem;
          border-radius: 0.5rem;
          margin: 1.5rem 0;
        }
        .swagger-ui .btn.authorize {
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 0.375rem;
        }
        .swagger-ui .btn.authorize:hover {
          background: #2563eb;
        }
        .swagger-ui .opblock.opblock-post .opblock-summary {
          border-color: #10b981;
        }
        .swagger-ui .opblock.opblock-post .opblock-summary-method {
          background: #10b981;
        }
        .swagger-ui .opblock.opblock-get .opblock-summary {
          border-color: #3b82f6;
        }
        .swagger-ui .opblock.opblock-get .opblock-summary-method {
          background: #3b82f6;
        }
        .swagger-ui .opblock.opblock-patch .opblock-summary {
          border-color: #f59e0b;
        }
        .swagger-ui .opblock.opblock-patch .opblock-summary-method {
          background: #f59e0b;
        }
        .swagger-ui .opblock.opblock-delete .opblock-summary {
          border-color: #ef4444;
        }
        .swagger-ui .opblock.opblock-delete .opblock-summary-method {
          background: #ef4444;
        }
      `}</style>
    </div>
  );
}