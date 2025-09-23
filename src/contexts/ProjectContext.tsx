"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react"

/**
 * Defines the shape of the project context, including the project name and a function to update it.
 */
type ProjectContextType = {
  projectName: string
  setProjectName: (name: string) => void
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined)

/**
 * Provides project-related state, like the project name, to its children components.
 * It also handles persisting the project name to localStorage.
 * @param children - The child components to render.
 * @returns A project context provider.
 */
export function ProjectProvider({ children }: { children: ReactNode }) {
  const [projectName, setProjectNameState] = useState<string>("ExpenseTracker Pro")

  useEffect(() => {
    const storedName = localStorage.getItem("projectName")
    if (storedName) {
      setProjectNameState(storedName)
    }
  }, [])

  const setProjectName = (name: string) => {
    setProjectNameState(name)
    localStorage.setItem("projectName", name)
  }

  return (
    <ProjectContext.Provider value={{ projectName, setProjectName }}>
      {children}
    </ProjectContext.Provider>
  )
}

/**
 * Custom hook to access the project context.
 * Throws an error if used outside of a `ProjectProvider`.
 * @returns The project context, including `projectName` and `setProjectName`.
 */
export function useProject() {
  const context = useContext(ProjectContext)
  if (context === undefined) throw new Error("useProject must be used within a ProjectProvider")
  return context
}