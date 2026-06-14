import {
  Banknote,
  Boxes,
  Building2,
  CalendarClock,
  ClipboardCheck,
  ClipboardList,
  Cog,
  Factory,
  FileBarChart,
  FileSearch,
  Home,
  Layers3,
  Package,
  PackageCheck,
  Repeat2,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Tags,
  Truck,
  UserCog,
  Warehouse,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavItem = {
  id: string
  label: string
  description: string
  icon: LucideIcon
  actionLabel?: string
  children?: NavItem[]
}

export const navigationItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    description: 'ERP workspace overview.',
    icon: Home,
  },
  {
    id: 'masters',
    label: 'Masters',
    description: 'Maintain reusable master data.',
    icon: Boxes,
    children: [
      { id: 'masters-group', label: 'Group', description: 'Manage item groups.', icon: Tags, actionLabel: 'Add Group' },
      { id: 'masters-subgroup', label: 'Subgroup', description: 'Manage item subgroups.', icon: Layers3, actionLabel: 'Add Subgroup' },
      { id: 'masters-category', label: 'Category', description: 'Manage item categories.', icon: Tags, actionLabel: 'Add Category' },
      { id: 'masters-item-type', label: 'ItemType', description: 'Manage item types.', icon: Package, actionLabel: 'Add ItemType' },
      { id: 'masters-unit', label: 'Unit', description: 'Manage units of measurement.', icon: PackageCheck, actionLabel: 'Add Unit' },
      { id: 'masters-currency', label: 'Currency', description: 'Manage currencies.', icon: Banknote, actionLabel: 'Add Currency' },
      { id: 'masters-department', label: 'Department', description: 'Manage departments.', icon: Building2, actionLabel: 'Add Department' },
      { id: 'masters-supplier', label: 'Supplier', description: 'Manage suppliers.', icon: Truck, actionLabel: 'Add Supplier' },
      { id: 'masters-warehouses', label: 'Warehouses', description: 'Manage warehouses.', icon: Warehouse, actionLabel: 'Add Warehouse' },
      { id: 'masters-machines', label: 'Machines', description: 'Manage machines.', icon: Factory, actionLabel: 'Add Machine' },
      { id: 'masters-machine-subgroups', label: 'Machine Subgroups', description: 'Manage machine subgroups.', icon: Layers3, actionLabel: 'Add Machine Subgroup' },
      { id: 'masters-add-item', label: 'Add Item', description: 'Create an item record.', icon: Package, actionLabel: 'Add Item' },
      { id: 'masters-item-search', label: 'Item Search', description: 'Search item records.', icon: Search },
    ],
  },
  {
    id: 'transaction',
    label: 'Transaction',
    description: 'Record purchasing and stock movements.',
    icon: ShoppingCart,
    children: [
      { id: 'transaction-purchase-request', label: 'Purchase Request', description: 'Prepare purchase requests.', icon: ClipboardList, actionLabel: 'Add Request' },
      { id: 'transaction-purchase-order', label: 'Purchase Order', description: 'Prepare purchase orders.', icon: ClipboardList, actionLabel: 'Add Order' },
      { id: 'transaction-purchase', label: 'Purchase', description: 'Record purchases.', icon: ShoppingCart, actionLabel: 'Add Purchase' },
      { id: 'transaction-purchase-list', label: 'Purchase List', description: 'Review purchase records.', icon: FileSearch },
      { id: 'transaction-good-receipt-note', label: 'Good Receipt Note', description: 'Record goods receipt notes.', icon: PackageCheck, actionLabel: 'Add GRN' },
      { id: 'transaction-grn-search', label: 'GRN Search', description: 'Search goods receipt notes.', icon: Search },
      { id: 'transaction-return-purchase', label: 'Return Purchase', description: 'Record purchase returns.', icon: Repeat2, actionLabel: 'Add Return' },
      { id: 'transaction-return-grn', label: 'Return GRN', description: 'Record GRN returns.', icon: Repeat2, actionLabel: 'Add Return GRN' },
      { id: 'transaction-quality-check', label: 'Quality Check', description: 'Review incoming quality checks.', icon: ClipboardCheck, actionLabel: 'Add Check' },
      { id: 'transaction-transfer', label: 'Transfer', description: 'Transfer stock.', icon: Repeat2, actionLabel: 'Add Transfer' },
      { id: 'transaction-transfer-receive', label: 'Transfer Receive', description: 'Receive transferred stock.', icon: PackageCheck, actionLabel: 'Receive Transfer' },
      { id: 'transaction-issue', label: 'Issue', description: 'Issue stock.', icon: Package, actionLabel: 'Add Issue' },
      { id: 'transaction-stock-in', label: 'Stock IN', description: 'Record stock inward movement.', icon: PackageCheck, actionLabel: 'Add Stock IN' },
      { id: 'transaction-stock-out', label: 'Stock Out', description: 'Record stock outward movement.', icon: Package, actionLabel: 'Add Stock Out' },
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
    description: 'Reporting area reserved for future screens.',
    icon: FileBarChart,
    children: [{ id: 'reports-decided-later', label: 'Will be decided later', description: 'Reports will be defined later.', icon: FileBarChart }],
  },
  {
    id: 'maintainence',
    label: 'Maintainence',
    description: 'Maintenance planning and work order navigation.',
    icon: Wrench,
    children: [
      { id: 'maintainence-home', label: 'Home', description: 'Maintenance home.', icon: Home },
      { id: 'maintainence-schedule', label: 'Schedule', description: 'Maintenance schedule.', icon: CalendarClock, actionLabel: 'Add Schedule' },
      { id: 'maintainence-due-list', label: 'Due List', description: 'Review due maintenance.', icon: ClipboardList },
      { id: 'maintainence-work-order', label: 'Work Order', description: 'Manage maintenance work orders.', icon: Wrench, actionLabel: 'Add Work Order' },
    ],
  },
  {
    id: 'utilities',
    label: 'Utilities',
    description: 'System setup and workflow utilities.',
    icon: Settings,
    children: [
      { id: 'utilities-company-setup', label: 'Company Setup', description: 'Configure company setup.', icon: Building2 },
      { id: 'utilities-system-configuration', label: 'System Configuration', description: 'Configure system behavior.', icon: Cog },
      { id: 'utilities-workflow', label: 'Workflow', description: 'Configure workflow rules.', icon: Repeat2 },
      { id: 'utilities-reminder-calender', label: 'Reminder Calender', description: 'Manage reminders.', icon: CalendarClock },
    ],
  },
  {
    id: 'user-access',
    label: 'User Access',
    description: 'Manage user access setup.',
    icon: ShieldCheck,
    children: [{ id: 'user-access-unit', label: 'Unit', description: 'Manage unit-level access.', icon: UserCog }],
  },
]

function findNavItemOrNull(id: string, items: NavItem[]): { item: NavItem; trail: NavItem[] } | null {
  for (const item of items) {
    if (item.id === id) {
      return { item, trail: [item] }
    }

    if (item.children) {
      const match = findNavItemOrNull(id, item.children)
      if (match) {
        return { item: match.item, trail: [item, ...match.trail] }
      }
    }
  }

  return null
}

export function findNavItem(id: string): { item: NavItem; trail: NavItem[] } {
  const match = findNavItemOrNull(id, navigationItems)
  if (match) {
    return match
  }

  return { item: navigationItems[0], trail: [navigationItems[0]] }
}
