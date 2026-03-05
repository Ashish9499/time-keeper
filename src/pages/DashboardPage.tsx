import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { mockTimesheets } from "@/data/mockTimesheets";
import StatusBadge from "@/components/StatusBadge";
import EntryModal from "@/components/EntryModal";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDown, ArrowUpDown } from "lucide-react";
import type { TimesheetEntry, NewEntryFormData } from "@/types/timesheet";
import { useToast } from "@/hooks/use-toast";

type SortField = "weekNumber" | "dateRange" | "status";
type SortDir = "asc" | "desc";

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [timesheets, setTimesheets] = useState<TimesheetEntry[]>(mockTimesheets);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("weekNumber");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<{ timesheetId: string; data: NewEntryFormData } | null>(null);
  const [perPage, setPerPage] = useState(5);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = [...timesheets];
    if (statusFilter !== "all") {
      list = list.filter((t) => t.status === statusFilter);
    }
    list.sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortField === "weekNumber") return (a.weekNumber - b.weekNumber) * mul;
      if (sortField === "status") return a.status.localeCompare(b.status) * mul;
      return a.dateRange.localeCompare(b.dateRange) * mul;
    });
    return list;
  }, [timesheets, statusFilter, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleSort = (field: SortField) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  };

  const handleAddEntry = (data: NewEntryFormData) => {
    toast({ title: "Entry added", description: `${data.taskDescription} - ${data.hours}hrs` });
  };

  const getAction = (status: string) => {
    if (status === "completed") return "View";
    if (status === "incomplete") return "Update";
    return "Create";
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <h1 className="text-lg font-bold text-foreground">ticktock</h1>
          <span className="text-sm text-muted-foreground">Timesheets</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-foreground">{user?.name}</span>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto p-6">
        <div className="bg-card rounded-lg border border-border">
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-foreground">Your Timesheets</h2>
            <div className="flex items-center gap-3">
              <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="incomplete">Incomplete</SelectItem>
                  <SelectItem value="missing">Missing</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={() => setModalOpen(true)} size="sm">
                + Add Entry
              </Button>
            </div>
          </div>

          {/* Table */}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("weekNumber")}>
                  <span className="flex items-center gap-1">WEEK # <ArrowUpDown className="h-3 w-3" /></span>
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("dateRange")}>
                  <span className="flex items-center gap-1">DATE <ArrowUpDown className="h-3 w-3" /></span>
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("status")}>
                  <span className="flex items-center gap-1">STATUS <ArrowUpDown className="h-3 w-3" /></span>
                </TableHead>
                <TableHead className="text-right">ACTIONS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((ts) => (
                <TableRow key={ts.id}>
                  <TableCell>{ts.weekNumber}</TableCell>
                  <TableCell>{ts.dateRange}</TableCell>
                  <TableCell><StatusBadge status={ts.status} /></TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="link"
                      size="sm"
                      className="text-primary"
                      onClick={() => {
                        if (ts.status === "missing") setModalOpen(true);
                        else toast({ title: getAction(ts.status), description: `Week ${ts.weekNumber}` });
                      }}
                    >
                      {getAction(ts.status)}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {paginated.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                    No timesheets found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="p-4 flex items-center justify-between border-t border-border">
            <div className="flex items-center gap-2">
              <Select value={String(perPage)} onValueChange={(v) => { setPerPage(Number(v)); setPage(1); }}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 per page</SelectItem>
                  <SelectItem value="10">10 per page</SelectItem>
                  <SelectItem value="20">20 per page</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                Previous
              </Button>
              {Array.from({ length: totalPages }, (_, i) => (
                <Button
                  key={i + 1}
                  variant={page === i + 1 ? "default" : "ghost"}
                  size="sm"
                  className="w-8 h-8 p-0"
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </Button>
              ))}
              <Button variant="ghost" size="sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                Next
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          © 2024 tentwenty. All rights reserved.
        </footer>
      </main>

      <EntryModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleAddEntry} />
    </div>
  );
};

export default DashboardPage;
