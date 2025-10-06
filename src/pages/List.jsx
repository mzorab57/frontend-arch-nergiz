

export default function GenericList({
  title = 'List',
  columns = [],
  rows = [],
  loading = false,
  onCreate,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-gray-800/70 backdrop-blur rounded-xl border border-gray-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        {onCreate && (
          <button
            onClick={onCreate}
            className="inline-flex items-center gap-2 px-3 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white"
          >
            + New
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-900">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-3 py-2 text-left text-sm font-medium text-gray-300"
                >
                  {col.label}
                </th>
              ))}
              {(onEdit || onDelete) && (
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-300">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="bg-gray-800 divide-y divide-gray-700">
            {rows?.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-3 py-6 text-center text-gray-400">
                  No data
                </td>
              </tr>
            )}
            {rows?.map((row) => (
              <tr key={row.id ?? JSON.stringify(row)} className="hover:bg-gray-700/50">
                {columns.map((col) => (
                  <td key={col.key} className="px-3 py-2 text-sm text-gray-200">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {(onEdit || onDelete) && (
                  <td className="px-3 py-2">
                    <div className="flex gap-2">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="px-2 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-sm"
                        >
                          Edit
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(row)}
                          className="px-2 py-1 rounded bg-red-600 hover:bg-red-500 text-white text-sm"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {loading && (
        <div className="mt-3 text-sm text-gray-400">Loading...</div>
      )}
    </div>
  )
}