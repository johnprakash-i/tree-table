// src/components/TreeTable/TreeTable.tsx

import React, { useMemo, useState } from 'react';

import { TreeNode } from './TreeNode';
import { transformToTree } from '../../utils/helpers';
import type { FlatItem } from './types';

interface TreeTableProps {
  data: FlatItem[];
}

export const TreeTable: React.FC<TreeTableProps> = ({ data }) => {
  const [expandAll, setExpandAll] = useState(false);

  const treeData = useMemo(() => transformToTree(data), [data]);

  const handleExpandAll = () => {
    setExpandAll(!expandAll);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Inventory Tree View
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Hierarchical product catalog with categories and items
            </p>
          </div>
          <button
            onClick={handleExpandAll}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                     transition-colors duration-200 text-sm font-medium shadow-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {expandAll ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        {/* Column Headers - Desktop Only */}
        <div className="hidden sm:flex items-center bg-gray-100 border border-gray-200 rounded-t-lg py-3 px-4">
          <div className="w-6"></div>
          <div className="w-6 ml-2"></div>
          <div className="flex-1 ml-3 font-semibold text-gray-700 text-sm">
            Name
          </div>
          <div className="flex items-center gap-6 ml-4">
            <div className="text-right min-w-[60px] font-semibold text-gray-700 text-sm">
              Quantity
            </div>
            <div className="text-right min-w-[80px] font-semibold text-gray-700 text-sm">
              Rate
            </div>
            <div className="text-right min-w-[100px] font-semibold text-gray-700 text-sm">
              Total
            </div>
          </div>
        </div>
      </div>

      {/* Tree Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        {treeData.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No data available
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {treeData.map((node) => (
              <TreeNode key={node.id} node={node} expandAll={expandAll} />
            ))}
          </div>
        )}
      </div>

      {/* Stats Footer */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex flex-wrap gap-6 text-sm">
          <div>
            <span className="text-gray-600">Total Categories: </span>
            <span className="font-semibold text-gray-900">{treeData.length}</span>
          </div>
          <div>
            <span className="text-gray-600">Total Items: </span>
            <span className="font-semibold text-gray-900">{data.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};