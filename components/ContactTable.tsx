import React, { useMemo } from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  getFilteredRowModel,
} from '@tanstack/react-table';
import { MoreHorizontal, ArrowUpDown } from 'lucide-react';
import { Contact } from '../types';

interface ContactTableProps {
  data: Contact[];
  searchTerm: string;
}

const columnHelper = createColumnHelper<Contact>();

export const ContactTable: React.FC<ContactTableProps> = ({ data, searchTerm }) => {
  const columns = useMemo(() => [
    columnHelper.accessor('name', {
      header: 'Contact',
      cell: (info) => {
        const row = info.row.original;
        const initials = row.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        return (
          <div className="flex items-center gap-4">
            {row.avatar ? (
              <img src={row.avatar} alt={row.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold">
                {initials}
              </div>
            )}
            <div>
              <div className="font-semibold text-slate-900 text-sm">{row.name}</div>
              <div className="text-slate-500 text-xs">{row.email}</div>
            </div>
          </div>
        );
      },
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: (info) => {
        const status = info.getValue();
        const colors = {
          active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
          inactive: 'bg-slate-100 text-slate-600 border-slate-200',
          lead: 'bg-blue-50 text-blue-700 border-blue-200',
        };
        return (
          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium capitalize border ${colors[status]}`}>
            {status}
          </span>
        );
      },
    }),
    columnHelper.accessor('score', {
      header: 'Score',
      cell: (info) => {
        const score = info.getValue();
        let colorClass = "text-slate-500 bg-slate-100";
        if (score >= 80) colorClass = "text-emerald-600 bg-emerald-50 font-bold";
        else if (score >= 50) colorClass = "text-amber-600 bg-amber-50 font-semibold";
        else if (score < 30) colorClass = "text-red-500 bg-red-50";

        return (
          <div className="flex items-center gap-3">
             <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${colorClass}`}>
                {score}
             </div>
             <div className="w-20 bg-slate-100 rounded-full h-1.5">
               <div 
                 className={`h-1.5 rounded-full transition-all duration-500 ${score >= 80 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-400' : 'bg-red-400'}`}
                 style={{ width: `${score}%` }}
               />
             </div>
          </div>
        );
      }
    }),
    columnHelper.accessor('tags', {
      header: 'Tags',
      cell: (info) => (
        <div className="flex flex-wrap gap-1.5">
          {info.getValue().map((tag, i) => (
            <span key={i} className="px-2 py-0.5 bg-white border border-slate-200 text-slate-600 rounded text-[11px] font-medium shadow-sm">
              {tag}
            </span>
          ))}
        </div>
      ),
    }),
    columnHelper.accessor('company', {
      header: 'Company / Role',
      cell: (info) => (
        <div className="text-sm">
          <div className="text-slate-900 font-medium">{info.getValue()}</div>
          <div className="text-slate-500 text-xs">{info.row.original.role}</div>
        </div>
      ),
    }),
    columnHelper.display({
      id: 'actions',
      cell: () => (
        <div className="text-right">
            <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors">
                <MoreHorizontal size={18} />
            </button>
        </div>
      ),
    }),
  ], []);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: {
        globalFilter: searchTerm,
    },
    onGlobalFilterChange: () => {}, // Handled externally or by default
  });

  return (
    <div className="w-full h-full flex flex-col">
      <div className="overflow-auto flex-1 custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white sticky top-0 z-10 border-b border-slate-200 shadow-sm">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} className="hover:bg-slate-50/80 transition-colors group">
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="px-6 py-3.5">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {table.getRowModel().rows.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <p>No contacts found.</p>
            </div>
        )}
      </div>
      
      {/* Simple Pagination */}
      <div className="p-4 border-t border-slate-200 flex items-center justify-between bg-white text-sm text-slate-500">
          <div>
              Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </div>
          <div className="flex gap-2">
              <button 
                onClick={() => table.previousPage()} 
                disabled={!table.getCanPreviousPage()}
                className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button 
                onClick={() => table.nextPage()} 
                disabled={!table.getCanNextPage()}
                className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
          </div>
      </div>
    </div>
  );
};