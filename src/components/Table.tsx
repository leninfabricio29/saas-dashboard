import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

export interface Column<T> {
  key: keyof T;
  label: string;
  render?: (value: any, row: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  itemsPerPage?: number;
  searchableFields?: (keyof T)[];
  onRowClick?: (row: T) => void;
  title?: string;
  emptyMessage?: string;
}

export const Table = React.forwardRef<HTMLDivElement, TableProps<any>>(
  (
    {
      columns,
      data,
      itemsPerPage = 10,
      searchableFields = [],
      onRowClick,
      title,
      emptyMessage = 'No hay datos disponibles'
    },
    ref
  ) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{
      key: string;
      direction: 'asc' | 'desc';
    } | null>(null);

    // Filtrar datos según búsqueda
    const filteredData = useMemo(() => {
      if (!searchTerm || searchableFields.length === 0) {
        return data;
      }

      return data.filter((item) =>
        searchableFields.some((field) => {
          const value = item[field];
          if (value === null || value === undefined) return false;
          return String(value)
            .toLowerCase()
            .includes(searchTerm.toLowerCase());
        })
      );
    }, [data, searchTerm, searchableFields]);

    // Ordenar datos
    const sortedData = useMemo(() => {
      const sorted = [...filteredData];
      if (!sortConfig) return sorted;

      sorted.sort((a, b) => {
        const aValue = a[sortConfig.key as keyof typeof a];
        const bValue = b[sortConfig.key as keyof typeof b];

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });

      return sorted;
    }, [filteredData, sortConfig]);

    // Paginar datos
    const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = sortedData.slice(startIndex, endIndex);

    const handleSort = (key: string) => {
      const currentKey = sortConfig?.key;
      const currentDirection = sortConfig?.direction;

      if (currentKey === key && currentDirection === 'asc') {
        setSortConfig({ key, direction: 'desc' });
      } else {
        setSortConfig({ key, direction: 'asc' });
      }
    };

    const handlePreviousPage = () => {
      if (currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    };

    const handleNextPage = () => {
      if (currentPage < totalPages) {
        setCurrentPage(currentPage + 1);
      }
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
      setCurrentPage(1); // Reset a la primera página
    };

    return (
      <div ref={ref} className="w-full space-y-4">
        {/* Título y buscador */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {title && <h2 className="text-2xl font-bold text-gray-900">{title}</h2>}
          
          {searchableFields.length > 0 && (
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          )}
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {columns.map((column) => (
                  <th
                    key={String(column.key)}
                    className="px-6 py-3 text-left text-sm font-semibold text-gray-700"
                    style={{ width: column.width }}
                    onClick={() => column.sortable && handleSort(String(column.key))}
                  >
                    <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
                      {column.label}
                      {column.sortable && (
                        <span className="text-xs text-gray-400">
                          {sortConfig?.key === String(column.key) &&
                            (sortConfig.direction === 'asc' ? '▲' : '▼')}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((row, idx) => (
                  <tr
                    key={idx}
                    onClick={() => onRowClick?.(row)}
                    className={`border-b border-gray-200 transition ${
                      onRowClick ? 'cursor-pointer hover:bg-gray-50' : ''
                    }`}
                  >
                    {columns.map((column) => (
                      <td
                        key={String(column.key)}
                        className="px-6 py-4 text-sm text-gray-900"
                        style={{ width: column.width }}
                      >
                        {column.render
                          ? column.render(row[column.key], row)
                          : String(row[column.key] ?? '-')}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    {emptyMessage}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Paginador */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4">
          <div className="text-sm text-gray-600">
            Mostrando{' '}
            <span className="font-semibold">
              {currentData.length > 0 ? startIndex + 1 : 0}
            </span>{' '}
            a{' '}
            <span className="font-semibold">
              {Math.min(endIndex, sortedData.length)}
            </span>{' '}
            de <span className="font-semibold">{sortedData.length}</span> resultados
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              title="Página anterior"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }).map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                      currentPage === pageNum
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              {totalPages > 5 && (
                <span className="px-2 text-gray-500">...</span>
              )}
            </div>

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              title="Próxima página"
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    );
  }
);

Table.displayName = 'Table';
