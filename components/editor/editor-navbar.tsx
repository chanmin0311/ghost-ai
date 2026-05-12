"use client"

import { PanelLeftClose, PanelLeftOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EditorNavbarProps {
    isSidebarOpen: boolean
    onSidebarToggle: () => void
}

export function EditorNavbar({ isSidebarOpen, onSidebarToggle }: EditorNavbarProps) {
    return (
        <header className="flex h-12 shrink-0 items-center border-b border-surface-border bg-surface px-3">
            <div className="flex items-center">
                <Button variant="ghost" size="icon" onClick={onSidebarToggle} aria-label="Toggle sidebar">
                    {isSidebarOpen ? (
                        <PanelLeftClose className="h-5 w-5" />
                    ) : (
                        <PanelLeftOpen className="h-5 w-5" />
                    )}
                </Button>
            </div>
            <div className="flex flex-1 items-center justify-center" />
            <div className="flex items-center" />
        </header>
    )
}
