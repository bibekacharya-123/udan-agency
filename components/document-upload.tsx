"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload } from "lucide-react"

interface Folder {
  id: string
  name: string
}

interface DocumentUploadProps {
  folders: Folder[]
  onUpload: (file: File, folderId?: string) => void
}

export function DocumentUpload({ folders, onUpload }: DocumentUploadProps) {
  const [selectedFolder, setSelectedFolder] = useState<string>("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
  ]

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && allowedTypes.includes(file.type)) {
      setSelectedFile(file)
    } else {
      alert("Please select a valid file type (PDF, Word, Excel, or Image)")
    }
  }

  const handleUpload = () => {
    if (selectedFile && selectedFolder) {
      onUpload(selectedFile, selectedFolder)
      setSelectedFile(null)
      setSelectedFolder("")
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium">Select Folder</label>
        <Select value={selectedFolder} onValueChange={setSelectedFolder}>
          <SelectTrigger>
            <SelectValue placeholder="Choose a folder" />
          </SelectTrigger>
          <SelectContent>
            {folders.map((folder) => (
              <SelectItem key={folder.id} value={folder.id}>
                {folder.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="text-sm font-medium">Select File</label>
        <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors">
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileSelect}
            accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.gif,.webp"
            className="hidden"
          />
          <button onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center gap-2 w-full">
            <Upload className="w-8 h-8 text-muted-foreground" />
            <span className="text-sm font-medium">
              {selectedFile ? selectedFile.name : "Click to select or drag and drop"}
            </span>
            <span className="text-xs text-muted-foreground">PDF, Word, Excel, or Image files</span>
          </button>
        </div>
      </div>

      <Button onClick={handleUpload} disabled={!selectedFile || !selectedFolder} className="w-full">
        Upload Document
      </Button>
    </div>
  )
}
