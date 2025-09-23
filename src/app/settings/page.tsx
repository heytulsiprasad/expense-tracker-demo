"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProject } from "@/contexts/ProjectContext";
import { toast } from "sonner";

/**
 * Renders the settings page, allowing users to customize the project name
 * and manage their profile.
 */
export default function SettingsPage() {
  const { projectName, setProjectName } = useProject();
  const [newProjectName, setNewProjectName] = useState(projectName);
  const [profileEmail, setProfileEmail] = useState("");
  const [currency, setCurrency] = useState("INR");

  /**
   * Handles submission of the project name update form.
   * @param e The form event.
   */
  const handleProjectNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newProjectName.trim();
    if (!trimmedName) {
      toast.error("Project name cannot be empty");
      return;
    }
    setProjectName(trimmedName);
    toast.success("Project name updated successfully!");
  };

  /**
   * Handles submission of the profile settings form.
   * @param e The form event.
   */
  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile settings saved!");
  };

  return (
    <div className="grid gap-6 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle>Project Settings</CardTitle>
          <CardDescription>Customize your project name</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleProjectNameSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="project-name">Project Name</Label>
              <Input
                id="project-name"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="Enter project name"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit">Save Project Name</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setNewProjectName(projectName)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Manage your profile settings</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleProfileSubmit} className="grid gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="currency">Currency</Label>
                <Input
                  id="currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  placeholder="INR"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit">Save Profile</Button>
              <Button type="button" variant="outline">Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
