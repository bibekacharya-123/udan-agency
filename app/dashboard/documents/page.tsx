"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FileUp, FolderPlus, Trash2, FileText } from "lucide-react"
import { DocumentUpload } from "@/components/document-upload"
import { FolderManager } from "@/components/folder-manager"
import { DocumentList } from "@/components/document-list"

interface Folder {
  id: string
  name: string
  createdAt: Date
  documents: Document[]
}

interface Document {
  id: string
  name: string
  type: "pdf" | "word" | "excel" | "image"
  size: number
  uploadedAt: Date
  folderId?: string
}

export default function DocumentsPage() {
  const [folders, setFolders] = useState<Folder[]>([
    {
      id: "1",
      name: "Employee Documents",
      createdAt: new Date("2024-01-15"),
      documents: [
        { id: "d1", name: "Employee_List.xlsx", type: "excel", size: 245000, uploadedAt: new Date("2024-01-15") },
        { id: "d2", name: "Contracts.pdf", type: "pdf", size: 1024000, uploadedAt: new Date("2024-01-14") },
      ],
    },
    {
      id: "2",
      name: "Company Policies",
      createdAt: new Date("2024-01-10"),
      documents: [{ id: "d3", name: "HR_Policy.docx", type: "word", size: 512000, uploadedAt: new Date("2024-01-10") }],
    },
  ])

  const [selectedFolder, setSelectedFolder] = useState<string | null>(null)
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [showFolderDialog, setShowFolderDialog] = useState(false)

  const handleCreateFolder = (folderName: string) => {
    const newFolder: Folder = {
      id: Date.now().toString(),
      name: folderName,
      createdAt: new Date(),
      documents: [],
    }
    setFolders([...folders, newFolder])
    setShowFolderDialog(false)
  }

  const handleUploadDocument = (file: File, folderId?: string) => {
    const fileType = getFileType(file.name)
    const newDocument: Document = {
      id: Date.now().toString(),
      name: file.name,
      type: fileType,
      size: file.size,
      uploadedAt: new Date(),
      folderId,
    }

    setFolders(
      folders.map((folder) => {
        if (folderId && folder.id === folderId) {
          return { ...folder, documents: [...folder.documents, newDocument] }
        }
        return folder
      }),
    )
    setShowUploadDialog(false)
  }

  const handleDeleteDocument = (documentId: string, folderId: string) => {
    setFolders(
      folders.map((folder) => {
        if (folder.id === folderId) {
          return {
            ...folder,
            documents: folder.documents.filter((doc) => doc.id !== documentId),
          }
        }
        return folder
      }),
    )
  }

  const handleDeleteFolder = (folderId: string) => {
    setFolders(folders.filter((folder) => folder.id !== folderId))
    if (selectedFolder === folderId) {
      setSelectedFolder(null)
    }
  }

  const getFileType = (filename: string): "pdf" | "word" | "excel" | "image" => {
    const ext = filename.split(".").pop()?.toLowerCase()
    if (ext === "pdf") return "pdf"
    if (["doc", "docx"].includes(ext || "")) return "word"
    if (["xls", "xlsx"].includes(ext || "")) return "excel"
    if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext || "")) return "image"
    return "pdf"
  }

  const currentFolder = folders.find((f) => f.id === selectedFolder)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
          <p className="text-muted-foreground mt-2">Manage and organize your agency documents</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showFolderDialog} onOpenChange={setShowFolderDialog}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2 bg-transparent">
                <FolderPlus className="w-4 h-4" />
                New Folder
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Folder</DialogTitle>
                <DialogDescription>Enter a name for your new folder</DialogDescription>
              </DialogHeader>
              <FolderManager onCreateFolder={handleCreateFolder} />
            </DialogContent>
          </Dialog>

          <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-primary hover:bg-primary/90">
                <FileUp className="w-4 h-4" />
                Upload Document
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Document</DialogTitle>
                <DialogDescription>Upload PDF, Word, Excel, or Image files</DialogDescription>
              </DialogHeader>
              <DocumentUpload folders={folders} onUpload={handleUploadDocument} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Folders Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Folders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {folders.map((folder) => (
                <div
                  key={folder.id}
                  className={cn(
                    "p-3 rounded-lg cursor-pointer transition-colors flex items-center justify-between group",
                    selectedFolder === folder.id ? "bg-primary text-primary-foreground" : "hover:bg-secondary",
                  )}
                  onClick={() => setSelectedFolder(folder.id)}
                >
                  <span className="text-sm font-medium truncate">{folder.name}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDeleteFolder(folder.id)
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Documents Display */}
        <div className="lg:col-span-3">
          {currentFolder ? (
            <Card>
              <CardHeader>
                <CardTitle>{currentFolder.name}</CardTitle>
                <CardDescription>{currentFolder.documents.length} documents</CardDescription>
              </CardHeader>
              <CardContent>
                {currentFolder.documents.length > 0 ? (
                  <DocumentList
                    documents={currentFolder.documents}
                    onDelete={(docId) => handleDeleteDocument(docId, currentFolder.id)}
                  />
                ) : (
                  <div className="text-center py-12">
                    <FileUp className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground">No documents in this folder</p>
                    <p className="text-sm text-muted-foreground mt-1">Upload documents to get started</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="pt-12">
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">Select a folder to view documents</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ")
}
