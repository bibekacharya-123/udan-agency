"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface FolderManagerProps {
  onCreateFolder: (folderName: string) => void
}

export function FolderManager({ onCreateFolder }: FolderManagerProps) {
  const [folderName, setFolderName] = useState("")

  const handleCreate = () => {
    if (folderName.trim()) {
      onCreateFolder(folderName)
      setFolderName("")
    }
  }

  return (
    <div className="space-y-4">
      <Input
        placeholder="Enter folder name"
        value={folderName}
        onChange={(e) => setFolderName(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && handleCreate()}
      />
      <Button onClick={handleCreate} disabled={!folderName.trim()} className="w-full">
        Create Folder
      </Button>
    </div>
  )
}
