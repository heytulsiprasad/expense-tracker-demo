"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import "swagger-ui-react/swagger-ui.css";

const SwaggerUI = dynamic(() => import("swagger-ui-react"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-64">
      <div className="animate-pulse text-gray-500">Loading API Documentation...</div>
    </div>
  ),
});

export default function SwaggerConfig() {
  const [spec, setSpec] = useState<any>(null);
  const [supabaseUrl, setSupabaseUrl] = useState("");

  useEffect(() => {
    // Get the actual Supabase URL from environment variables
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    setSupabaseUrl(url);

    // Load and modify the OpenAPI spec
    fetch("/api-docs.json")
      .then((res) => res.json())
      .then((data) => {
        // Update the server URL with actual Supabase URL
        if (url) {
          data.servers[0].url = `${url}/rest/v1`;
          data.servers[0].variables.SUPABASE_URL.default = url;
        }
        setSpec(data);
      })
      .catch((err) => console.error("Failed to load API spec:", err));
  }, []);

  if (!spec) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading specification...</div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-blue-900 mb-2">Configuration</h3>
        <div className="text-sm text-blue-800 space-y-1">
          <p>
            <strong>Base URL:</strong>{" "}
            <code className="bg-blue-100 px-2 py-1 rounded">
              {supabaseUrl || "Not configured"}/rest/v1
            </code>
          </p>
          <p>
            <strong>Authentication:</strong> Use either the anon key in the{" "}
            <code className="bg-blue-100 px-1 rounded">apikey</code> header or a user JWT token as Bearer
            token
          </p>
        </div>
      </div>

      <SwaggerUI
        spec={spec}
        persistAuthorization={true}
        docExpansion="list"
        defaultModelsExpandDepth={1}
        defaultModelExpandDepth={1}
        tryItOutEnabled={true}
      />
    </>
  );
}