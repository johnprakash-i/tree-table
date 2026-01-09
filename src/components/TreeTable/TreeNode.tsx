// src/components/TreeTable/TreeNode.tsx

import React, { useState, useEffect } from 'react';

import { Icon } from '../common/Icon';
import { calculateTotal, formatCurrency } from '../../utils/helpers';
import type { TreeItem } from './types';

interface TreeNodeProps {
  node: TreeItem;
  expandAll?: boolean;
}

export const TreeNode: React.FC<TreeNodeProps> = ({ node, expandAll }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  useEffect(() => {
    if (expandAll !== undefined) {
      setIsExpanded(expandAll);
    }
  }, [expandAll]);

  const handleToggle = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };

  const getIndentClass = () => {
    const indents = ['pl-4', 'pl-8', 'pl-12', 'pl-16'];
    return indents[node.level] || 'pl-20';
  };

  const getBackgroundClass = () => {
    if (node.type === 'category') return 'bg-blue-50 hover:bg-blue-100';
    if (node.type === 'subcategory1') return 'bg-gray-50 hover:bg-gray-100';
    if (node.type === 'subcategory2') return 'bg-slate-50 hover:bg-slate-100';
    return 'bg-white hover:bg-gray-50';
  };

  const getTextClass = () => {
    if (node.type === 'category') return 'font-semibold text-blue-900 text-base';
    if (node.type === 'subcategory1') return 'font-medium text-gray-800 text-sm';
    if (node.type === 'subcategory2') return 'font-medium text-gray-700 text-sm';
    return 'text-gray-600 text-sm';
  };

  const getIcon = () => {
    if (node.type === 'item') return <Icon type="file" className="text-gray-400" />;
    if (node.type === 'category') return <Icon type="package" isOpen={isExpanded} className="text-blue-600" />;
    return <Icon type="folder" isOpen={isExpanded} className="text-gray-500" />;
  };

  const total = calculateTotal(node.quantity, node.rate);

  return (
    <>
      <div
        className={`
          ${getBackgroundClass()}
          border-b border-gray-200
          transition-colors duration-150
          ${hasChildren ? 'cursor-pointer' : 'cursor-default'}
        `}
        onClick={handleToggle}
      >
        <div className={`flex items-center py-3 px-4 ${getIndentClass()}`}>
          {/* Expand/Collapse Button */}
          <div className="w-6 flex-shrink-0">
            {hasChildren && (
              <Icon
                type="chevron"
                isOpen={isExpanded}
                className="text-gray-500"
              />
            )}
          </div>

          {/* Icon */}
          <div className="w-6 flex-shrink-0 ml-2">
            {getIcon()}
          </div>

          {/* Name */}
          <div className={`flex-1 ml-3 ${getTextClass()}`}>
            {node.name}
          </div>

          {/* Quantity, Rate, Total - Only for items */}
          {node.type === 'item' && (
            <div className="flex items-center gap-6 ml-4">
              <div className="text-right min-w-[60px]">
                <span className="text-xs text-gray-500 block sm:hidden">Qty</span>
                <span className="text-sm font-medium text-gray-700">
                  {node.quantity}
                </span>
              </div>
              <div className="text-right min-w-[80px]">
                <span className="text-xs text-gray-500 block sm:hidden">Rate</span>
                <span className="text-sm font-medium text-gray-700">
                  {formatCurrency(node.rate || 0)}
                </span>
              </div>
              <div className="text-right min-w-[100px]">
                <span className="text-xs text-gray-500 block sm:hidden">Total</span>
                <span className="text-sm font-semibold text-blue-600">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Children */}
      {hasChildren && isExpanded && (
        <div className="transition-all duration-200">
          {node.children!.map((child) => (
            <TreeNode key={child.id} node={child} />
          ))}
        </div>
      )}
    </>
  );
};