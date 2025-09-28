// Re-export existing layout modules to the new shared path
export * from '@/layouts/use-layout';
export * from '@/layouts/layout-switcher';
export * from '@/layouts/hamburger-button';
export * from '@/layouts/drawer-header';
export * from '@/layouts/messages-dropdown';
export * from '@/layouts/profile-menu';
export * from '@/layouts/notification-dropdown';
export * from '@/layouts/settings-button';
export * from '@/layouts/settings-drawer';
export * from '@/layouts/sticky-header';

// Note: layout subfolders (beryllium, boron, etc.) are not re-exported here
// to avoid large monolithic barrels. Import them through '@/layouts/*' if needed.
