"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface ProjectContextType {
  projectName: string
  setProjectName: (name: string) => void
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined)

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

export function useProject() {
  const context = useContext(ProjectContext)
  if (context === undefined) {
    throw new Error("useProject must be used within a ProjectProvider")
  }
  return context
}