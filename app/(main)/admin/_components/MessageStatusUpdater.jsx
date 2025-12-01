"use client";

import { updateMessageStatus } from "@/actions/admin";
import { useState } from "react";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const STATUS_MAP = {
    NEW: { label: "New", color: "bg-red-500" },
    IN_PROGRESS: { label: "In Progress", color: "bg-yellow-500" },
    RESOLVED: { label: "Resolved", color: "bg-teal-500" },
};
const STATUS_OPTIONS = ["NEW", "IN_PROGRESS", "RESOLVED"];

export default function MessageStatusUpdater({ messageId, initialStatus }) {
    const [status, setStatus] = useState(initialStatus);
    const [loading, setLoading] = useState(false);

    const handleStatusChange = async (newStatus) => {
        setLoading(true);
        
        try {
            const result = await updateMessageStatus(messageId, newStatus);
            if (result.success) {
                setStatus(newStatus); // Update UI state on success
                toast.success(`Message status updated to ${newStatus}`);
            } else {
                // If update fails, revert status
                toast.error(result.error || "Failed to update status.");
            }
        } catch (error) {
            toast.error("An internal error occurred while updating status.");
        } finally {
            setLoading(false);
        }
    };

    const currentStyle = STATUS_MAP[status] || STATUS_MAP.NEW;

    return (
        <Select value={status} onValueChange={handleStatusChange} disabled={loading}>
            <SelectTrigger className={`w-[140px] h-9 font-semibold ${currentStyle.color} text-white hover:opacity-90 transition`}>
                <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
                {STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>
                        {STATUS_MAP[option].label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}