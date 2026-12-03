/*
 * Module imagery, copied from the static/description folders of odoostore-19 and
 * re-encoded for the web. Icons are capped at 160px, screenshots at 1000px wide and
 * JPEG quality 72.
 *
 * Add new modules with scripts/prep-module-images.py, do not hand-edit.
 */

export interface ModuleShot { src: string; w: number; h: number }
export interface ModuleMedia {
  icon: string;
  /** Banner path plus its intrinsic size. The banners are not a single
   *  shape: measured ratios run from 1.97:1 to 3.00:1 across ten distinct
   *  values, so one CSS aspect box cannot hold them and the browser needs
   *  the real numbers to reserve the right space. */
  banner: string;
  bannerW?: number;
  bannerH?: number;
  shots: ModuleShot[];
}

export const MODULE_MEDIA: Record<string, ModuleMedia> = {
 "w4_direct_print": {
  "icon": "/modules/w4_direct_print/icon.png",
  "banner": "/modules/w4_direct_print/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_direct_print/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_direct_print/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_direct_print/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_pos_print": {
  "icon": "/modules/w4_pos_print/icon.png",
  "banner": "/modules/w4_pos_print/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_pos_print/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_pos_print/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_pos_print/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_base": {
  "icon": "/modules/w4_resto_base/icon.png",
  "banner": "/modules/w4_resto_base/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_base/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_base/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_base/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_branch_transfer": {
  "icon": "/modules/w4_resto_branch_transfer/icon.png",
  "banner": "/modules/w4_resto_branch_transfer/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_branch_transfer/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_branch_transfer/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_branch_transfer/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_call_center": {
  "icon": "/modules/w4_resto_call_center/icon.png",
  "banner": "/modules/w4_resto_call_center/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_call_center/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_call_center/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_call_center/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_delivery": {
  "icon": "/modules/w4_resto_delivery/icon.png",
  "banner": "/modules/w4_resto_delivery/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_delivery/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_delivery/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_delivery/shot-3.jpg",
    "w": 1000,
    "h": 2164
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_inventory": {
  "icon": "/modules/w4_resto_inventory/icon.png",
  "banner": "/modules/w4_resto_inventory/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_inventory/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_inventory/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_inventory/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_kds": {
  "icon": "/modules/w4_resto_kds/icon.png",
  "banner": "/modules/w4_resto_kds/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_kds/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_kds/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_kds/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_loyalty": {
  "icon": "/modules/w4_resto_loyalty/icon.png",
  "banner": "/modules/w4_resto_loyalty/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_loyalty/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_loyalty/shot-2.jpg",
    "w": 1000,
    "h": 2164
   },
   {
    "src": "/modules/w4_resto_loyalty/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_menu": {
  "icon": "/modules/w4_resto_menu/icon.png",
  "banner": "/modules/w4_resto_menu/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_menu/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_menu/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_menu/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_online_orders": {
  "icon": "/modules/w4_resto_online_orders/icon.png",
  "banner": "/modules/w4_resto_online_orders/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_online_orders/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_online_orders/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_online_orders/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_order_taker": {
  "icon": "/modules/w4_resto_order_taker/icon.png",
  "banner": "/modules/w4_resto_order_taker/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_order_taker/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_order_taker/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_order_taker/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_payments": {
  "icon": "/modules/w4_resto_payments/icon.png",
  "banner": "/modules/w4_resto_payments/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_payments/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_payments/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_payments/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_pos_mobile": {
  "icon": "/modules/w4_resto_pos_mobile/icon.png",
  "banner": "/modules/w4_resto_pos_mobile/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_pos_mobile/shot-1.jpg",
    "w": 1000,
    "h": 2164
   },
   {
    "src": "/modules/w4_resto_pos_mobile/shot-2.jpg",
    "w": 1000,
    "h": 2164
   },
   {
    "src": "/modules/w4_resto_pos_mobile/shot-3.jpg",
    "w": 1000,
    "h": 2164
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_print_bridge": {
  "icon": "/modules/w4_resto_print_bridge/icon.png",
  "banner": "/modules/w4_resto_print_bridge/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_print_bridge/shot-1.jpg",
    "w": 512,
    "h": 791
   },
   {
    "src": "/modules/w4_resto_print_bridge/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_print_bridge/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_reports": {
  "icon": "/modules/w4_resto_reports/icon.png",
  "banner": "/modules/w4_resto_reports/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_reports/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_reports/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_reports/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_reservations": {
  "icon": "/modules/w4_resto_reservations/icon.png",
  "banner": "/modules/w4_resto_reservations/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_reservations/shot-1.jpg",
    "w": 1000,
    "h": 695
   },
   {
    "src": "/modules/w4_resto_reservations/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_reservations/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_suite": {
  "icon": "/modules/w4_resto_suite/icon.png",
  "banner": "/modules/w4_resto_suite/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_suite/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_suite/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_suite/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_table_ops": {
  "icon": "/modules/w4_resto_table_ops/icon.png",
  "banner": "/modules/w4_resto_table_ops/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_table_ops/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_table_ops/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_table_ops/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_tax_compliance": {
  "icon": "/modules/w4_resto_tax_compliance/icon.png",
  "banner": "/modules/w4_resto_tax_compliance/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_tax_compliance/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_tax_compliance/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_resto_tax_compliance/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4_resto_website": {
  "icon": "/modules/w4_resto_website/icon.png",
  "banner": "/modules/w4_resto_website/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_resto_website/shot-1.jpg",
    "w": 1000,
    "h": 672
   },
   {
    "src": "/modules/w4_resto_website/shot-2.jpg",
    "w": 1000,
    "h": 659
   },
   {
    "src": "/modules/w4_resto_website/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "w4_retail_base": {
  "icon": "/modules/w4_retail_base/icon.png",
  "banner": "/modules/w4_retail_base/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_retail_base/shot-1.jpg",
    "w": 1000,
    "h": 264
   },
   {
    "src": "/modules/w4_retail_base/shot-2.jpg",
    "w": 585,
    "h": 1050
   },
   {
    "src": "/modules/w4_retail_base/shot-3.jpg",
    "w": 1000,
    "h": 208
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "w4_retail_website": {
  "icon": "/modules/w4_retail_website/icon.png",
  "banner": "/modules/w4_retail_website/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4_retail_website/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_retail_website/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4_retail_website/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "w4t_auto_parts_wholesale": {
  "icon": "/modules/w4t_auto_parts_wholesale/icon.png",
  "banner": "/modules/w4t_auto_parts_wholesale/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4t_auto_parts_wholesale/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4t_auto_parts_wholesale/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4t_auto_parts_wholesale/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "w4t_garage_enterprise": {
  "icon": "/modules/w4t_garage_enterprise/icon.png",
  "banner": "/modules/w4t_garage_enterprise/banner.jpg",
  "shots": [
   {
    "src": "/modules/w4t_garage_enterprise/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4t_garage_enterprise/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/w4t_garage_enterprise/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "w4t_garage_management": {
  "icon": "/modules/w4t_garage_management/icon.png",
  "banner": "/modules/w4t_garage_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "w4t_pharmacy_management": {
  "icon": "/modules/w4t_pharmacy_management/icon.png",
  "banner": "/modules/w4t_pharmacy_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "way4tech_enterprise_theme": {
  "icon": "/modules/way4tech_enterprise_theme/icon.png",
  "banner": "/modules/way4tech_enterprise_theme/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/way4tech_enterprise_theme/shot-1.jpg",
    "w": 1000,
    "h": 479
   },
   {
    "src": "/modules/way4tech_enterprise_theme/shot-2.jpg",
    "w": 1000,
    "h": 478
   },
   {
    "src": "/modules/way4tech_enterprise_theme/shot-3.jpg",
    "w": 1000,
    "h": 481
   }
  ]
 },
 "wt_account_asset": {
  "icon": "/modules/wt_account_asset/icon.png",
  "banner": "/modules/wt_account_asset/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_accounting_dashboard": {
  "icon": "/modules/wt_accounting_dashboard/icon.png",
  "banner": "/modules/wt_accounting_dashboard/banner.jpg",
  "bannerW": 628,
  "bannerH": 314,
  "shots": [
   {
    "src": "/modules/wt_accounting_dashboard/shot-1.jpg",
    "w": 1000,
    "h": 436
   },
   {
    "src": "/modules/wt_accounting_dashboard/shot-2.jpg",
    "w": 1000,
    "h": 426
   },
   {
    "src": "/modules/wt_accounting_dashboard/shot-3.jpg",
    "w": 1000,
    "h": 433
   }
  ]
 },
 "wt_accounting_pro": {
  "icon": "/modules/wt_accounting_pro/icon.png",
  "banner": "/modules/wt_accounting_pro/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro/shot-2.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_approvals": {
  "icon": "/modules/wt_accounting_pro_approvals/icon.png",
  "banner": "/modules/wt_accounting_pro_approvals/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_approvals/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_approvals/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_approvals/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_assets": {
  "icon": "/modules/wt_accounting_pro_assets/icon.png",
  "banner": "/modules/wt_accounting_pro_assets/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_assets/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_assets/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_assets/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_assets_approvals": {
  "icon": "/modules/wt_accounting_pro_assets_approvals/icon.png",
  "banner": "/modules/wt_accounting_pro_assets_approvals/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_assets_approvals/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_assets_approvals/shot-2.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_audit": {
  "icon": "/modules/wt_accounting_pro_audit/icon.png",
  "banner": "/modules/wt_accounting_pro_audit/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_audit/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_audit/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_audit/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_bank": {
  "icon": "/modules/wt_accounting_pro_bank/icon.png",
  "banner": "/modules/wt_accounting_pro_bank/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_bank/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_bank/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_bank/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_batch_approval": {
  "icon": "/modules/wt_accounting_pro_batch_approval/icon.png",
  "banner": "/modules/wt_accounting_pro_batch_approval/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_batch_approval/shot-1.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_batch_payment": {
  "icon": "/modules/wt_accounting_pro_batch_payment/icon.png",
  "banner": "/modules/wt_accounting_pro_batch_payment/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_batch_payment/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_batch_payment/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_batch_payment/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_budget": {
  "icon": "/modules/wt_accounting_pro_budget/icon.png",
  "banner": "/modules/wt_accounting_pro_budget/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_budget/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_budget/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_budget/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_budget_purchase": {
  "icon": "/modules/wt_accounting_pro_budget_purchase/icon.png",
  "banner": "/modules/wt_accounting_pro_budget_purchase/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_budget_purchase/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_budget_purchase/shot-2.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_budget_reports": {
  "icon": "/modules/wt_accounting_pro_budget_reports/icon.png",
  "banner": "/modules/wt_accounting_pro_budget_reports/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_budget_reports/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_budget_reports/shot-2.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_cheque": {
  "icon": "/modules/wt_accounting_pro_cheque/icon.png",
  "banner": "/modules/wt_accounting_pro_cheque/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_cheque/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_cheque/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_cheque/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_credit_sale": {
  "icon": "/modules/wt_accounting_pro_credit_sale/icon.png",
  "banner": "/modules/wt_accounting_pro_credit_sale/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_credit_sale/shot-1.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_dashboard": {
  "icon": "/modules/wt_accounting_pro_dashboard/icon.png",
  "banner": "/modules/wt_accounting_pro_dashboard/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_dashboard/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_dashboard/shot-2.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_followup": {
  "icon": "/modules/wt_accounting_pro_followup/icon.png",
  "banner": "/modules/wt_accounting_pro_followup/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_followup/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_followup/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_followup/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_recurring": {
  "icon": "/modules/wt_accounting_pro_recurring/icon.png",
  "banner": "/modules/wt_accounting_pro_recurring/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_recurring/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_recurring/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_recurring/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_accounting_pro_reports": {
  "icon": "/modules/wt_accounting_pro_reports/icon.png",
  "banner": "/modules/wt_accounting_pro_reports/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_accounting_pro_reports/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_reports/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_accounting_pro_reports/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_agriculture_farm": {
  "icon": "/modules/wt_agriculture_farm/icon.png",
  "banner": "/modules/wt_agriculture_farm/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_ai_assistant": {
  "icon": "/modules/wt_ai_assistant/icon.png",
  "banner": "/modules/wt_ai_assistant/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_ai_assistant/shot-1.jpg",
    "w": 1000,
    "h": 627
   },
   {
    "src": "/modules/wt_ai_assistant/shot-2.jpg",
    "w": 1000,
    "h": 627
   },
   {
    "src": "/modules/wt_ai_assistant/shot-3.jpg",
    "w": 1000,
    "h": 627
   }
  ]
 },
 "wt_appointment_booking": {
  "icon": "/modules/wt_appointment_booking/icon.png",
  "banner": "/modules/wt_appointment_booking/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_approval_workflow": {
  "icon": "/modules/wt_approval_workflow/icon.png",
  "banner": "/modules/wt_approval_workflow/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_approval_workflow/shot-1.jpg",
    "w": 1000,
    "h": 627
   },
   {
    "src": "/modules/wt_approval_workflow/shot-2.jpg",
    "w": 1000,
    "h": 627
   },
   {
    "src": "/modules/wt_approval_workflow/shot-3.jpg",
    "w": 1000,
    "h": 627
   }
  ]
 },
 "wt_audit_log": {
  "icon": "/modules/wt_audit_log/icon.png",
  "banner": "/modules/wt_audit_log/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_audit_log/shot-1.jpg",
    "w": 1000,
    "h": 650
   },
   {
    "src": "/modules/wt_audit_log/shot-2.jpg",
    "w": 1000,
    "h": 650
   },
   {
    "src": "/modules/wt_audit_log/shot-3.jpg",
    "w": 1000,
    "h": 650
   }
  ]
 },
 "wt_auto_cancel_quotation": {
  "icon": "/modules/wt_auto_cancel_quotation/icon.png",
  "banner": "/modules/wt_auto_cancel_quotation/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_auto_cancel_quotation/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_auto_confirm_so": {
  "icon": "/modules/wt_auto_confirm_so/icon.png",
  "banner": "/modules/wt_auto_confirm_so/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_auto_confirm_so/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_auto_delivery": {
  "icon": "/modules/wt_auto_delivery/icon.png",
  "banner": "/modules/wt_auto_delivery/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_auto_delivery/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_auto_receipt": {
  "icon": "/modules/wt_auto_receipt/icon.png",
  "banner": "/modules/wt_auto_receipt/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_auto_receipt/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_backup_agent_link": {
  "icon": "/modules/wt_backup_agent_link/icon.png",
  "banner": "/modules/wt_backup_agent_link/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_backup_agent_link/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_backup_agent_link/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_backup_agent_link/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_bank_statement_import": {
  "icon": "/modules/wt_bank_statement_import/icon.png",
  "banner": "/modules/wt_bank_statement_import/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_barcode_scanner_offline": {
  "icon": "/modules/wt_barcode_scanner_offline/icon.png",
  "banner": "/modules/wt_barcode_scanner_offline/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_barcode_scanner_offline/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_barcode_scanner_offline/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_barcode_scanner_offline/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ]
 },
 "wt_barcode_warehouse": {
  "icon": "/modules/wt_barcode_warehouse/icon.png",
  "banner": "/modules/wt_barcode_warehouse/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_budget_control": {
  "icon": "/modules/wt_budget_control/icon.png",
  "banner": "/modules/wt_budget_control/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_caller_id": {
  "icon": "/modules/wt_caller_id/icon.png",
  "banner": "/modules/wt_caller_id/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_caller_id/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_caller_id/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_caller_id/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_car_wash_pos": {
  "icon": "/modules/wt_car_wash_pos/icon.png",
  "banner": "/modules/wt_car_wash_pos/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_car_wash_pos/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_car_wash_pos/shot-2.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_carwash_management": {
  "icon": "/modules/wt_carwash_management/icon.png",
  "banner": "/modules/wt_carwash_management/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_carwash_management/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_carwash_management/shot-2.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_carwash_management/shot-3.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_cod_order_verification": {
  "icon": "/modules/wt_cod_order_verification/icon.png",
  "banner": "/modules/wt_cod_order_verification/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_cod_order_verification/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_cod_order_verification/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_cod_order_verification/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_construction_management": {
  "icon": "/modules/wt_construction_management/icon.png",
  "banner": "/modules/wt_construction_management/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_construction_management/shot-1.jpg",
    "w": 1000,
    "h": 650
   },
   {
    "src": "/modules/wt_construction_management/shot-2.jpg",
    "w": 1000,
    "h": 650
   },
   {
    "src": "/modules/wt_construction_management/shot-3.jpg",
    "w": 1000,
    "h": 650
   }
  ]
 },
 "wt_construction_management_enterprise": {
  "icon": "/modules/wt_construction_management_enterprise/icon.png",
  "banner": "/modules/wt_construction_management_enterprise/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_construction_management_enterprise/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_construction_management_enterprise/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_construction_management_enterprise/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_coworking_space": {
  "icon": "/modules/wt_coworking_space/icon.png",
  "banner": "/modules/wt_coworking_space/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_crm_dashboard": {
  "icon": "/modules/wt_crm_dashboard/icon.png",
  "banner": "/modules/wt_crm_dashboard/banner.jpg",
  "bannerW": 628,
  "bannerH": 314,
  "shots": [
   {
    "src": "/modules/wt_crm_dashboard/shot-1.jpg",
    "w": 1000,
    "h": 425
   },
   {
    "src": "/modules/wt_crm_dashboard/shot-2.jpg",
    "w": 1000,
    "h": 424
   },
   {
    "src": "/modules/wt_crm_dashboard/shot-3.jpg",
    "w": 1000,
    "h": 414
   }
  ]
 },
 "wt_custom_backend_theme": {
  "icon": "/modules/wt_custom_backend_theme/icon.png",
  "banner": "/modules/wt_custom_backend_theme/banner.jpg",
  "bannerW": 628,
  "bannerH": 330,
  "shots": []
 },
 "wt_dashboard_builder": {
  "icon": "/modules/wt_dashboard_builder/icon.png",
  "banner": "/modules/wt_dashboard_builder/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_dashboard_builder/shot-1.jpg",
    "w": 1000,
    "h": 650
   },
   {
    "src": "/modules/wt_dashboard_builder/shot-2.jpg",
    "w": 1000,
    "h": 650
   },
   {
    "src": "/modules/wt_dashboard_builder/shot-3.jpg",
    "w": 1000,
    "h": 650
   }
  ]
 },
 "wt_db_backup_cloud": {
  "icon": "/modules/wt_db_backup_cloud/icon.png",
  "banner": "/modules/wt_db_backup_cloud/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": []
 },
 "wt_debrand_odoo": {
  "icon": "/modules/wt_debrand_odoo/icon.png",
  "banner": "/modules/wt_debrand_odoo/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_debrand_odoo/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_debrand_odoo/shot-2.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_debrand_odoo/shot-3.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_default_filters": {
  "icon": "/modules/wt_default_filters/icon.png",
  "banner": "/modules/wt_default_filters/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_default_filters/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_delivery_carrier_connector": {
  "icon": "/modules/wt_delivery_carrier_connector/icon.png",
  "banner": "/modules/wt_delivery_carrier_connector/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_delivery_melhor_envio": {
  "icon": "/modules/wt_delivery_melhor_envio/icon.png",
  "banner": "/modules/wt_delivery_melhor_envio/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_delivery_melhor_envio/shot-1.jpg",
    "w": 1000,
    "h": 1007
   },
   {
    "src": "/modules/wt_delivery_melhor_envio/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_delivery_melhor_envio/shot-3.jpg",
    "w": 1000,
    "h": 694
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_delivery_ninjavan": {
  "icon": "/modules/wt_delivery_ninjavan/icon.png",
  "banner": "/modules/wt_delivery_ninjavan/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_delivery_ninjavan/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_delivery_ninjavan/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_delivery_ninjavan/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_delivery_pk_couriers": {
  "icon": "/modules/wt_delivery_pk_couriers/icon.png",
  "banner": "/modules/wt_delivery_pk_couriers/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_delivery_pk_couriers/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_delivery_pk_couriers/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_delivery_pk_couriers/shot-3.jpg",
    "w": 645,
    "h": 958
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_dental_clinic_pos": {
  "icon": "/modules/wt_dental_clinic_pos/icon.png",
  "banner": "/modules/wt_dental_clinic_pos/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_dental_clinic_pos/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_dental_clinic_pos/shot-2.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_dental_management": {
  "icon": "/modules/wt_dental_management/icon.png",
  "banner": "/modules/wt_dental_management/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_dental_management/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_dental_management/shot-2.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_dental_management/shot-3.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_direct_print_account": {
  "icon": "/modules/wt_direct_print_account/icon.png",
  "banner": "/modules/wt_direct_print_account/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_direct_print_account/shot-1.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_direct_print_stock": {
  "icon": "/modules/wt_direct_print_stock/icon.png",
  "banner": "/modules/wt_direct_print_stock/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_direct_print_stock/shot-1.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_doc_capture": {
  "icon": "/modules/wt_doc_capture/icon.png",
  "banner": "/modules/wt_doc_capture/banner.jpg",
  "shots": [],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_doc_capture_account": {
  "icon": "/modules/wt_doc_capture_account/icon.png",
  "banner": "/modules/wt_doc_capture_account/banner.jpg",
  "shots": [],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_documents_dms": {
  "icon": "/modules/wt_documents_dms/icon.png",
  "banner": "/modules/wt_documents_dms/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_duplicate_partner": {
  "icon": "/modules/wt_duplicate_partner/icon.png",
  "banner": "/modules/wt_duplicate_partner/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_duplicate_partner/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_dynamic_financial_reports": {
  "icon": "/modules/wt_dynamic_financial_reports/icon.png",
  "banner": "/modules/wt_dynamic_financial_reports/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_dynamic_financial_reports/shot-1.jpg",
    "w": 1000,
    "h": 501
   },
   {
    "src": "/modules/wt_dynamic_financial_reports/shot-2.jpg",
    "w": 1000,
    "h": 501
   },
   {
    "src": "/modules/wt_dynamic_financial_reports/shot-3.jpg",
    "w": 1000,
    "h": 627
   }
  ]
 },
 "wt_enterprise_salon": {
  "icon": "/modules/wt_enterprise_salon/icon.png",
  "banner": "/modules/wt_enterprise_salon/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_enterprise_salon/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_enterprise_salon/shot-2.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_enterprise_salon/shot-3.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_enterprise_school": {
  "icon": "/modules/wt_enterprise_school/icon.png",
  "banner": "/modules/wt_enterprise_school/banner.jpg",
  "bannerW": 730,
  "bannerH": 280,
  "shots": []
 },
 "wt_enterprise_theme": {
  "icon": "/modules/wt_enterprise_theme/icon.png",
  "banner": "",
  "shots": [
   {
    "src": "/modules/wt_enterprise_theme/shot-1.jpg",
    "w": 1000,
    "h": 479
   },
   {
    "src": "/modules/wt_enterprise_theme/shot-2.jpg",
    "w": 1000,
    "h": 478
   },
   {
    "src": "/modules/wt_enterprise_theme/shot-3.jpg",
    "w": 1000,
    "h": 481
   }
  ]
 },
 "wt_equipment_rental": {
  "icon": "/modules/wt_equipment_rental/icon.png",
  "banner": "/modules/wt_equipment_rental/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_event_management": {
  "icon": "/modules/wt_event_management/icon.png",
  "banner": "/modules/wt_event_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_face_attendance": {
  "icon": "/modules/wt_face_attendance/icon.png",
  "banner": "/modules/wt_face_attendance/banner.jpg",
  "shots": [],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_facility_enterprise": {
  "icon": "/modules/wt_facility_enterprise/icon.png",
  "banner": "/modules/wt_facility_enterprise/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_facility_enterprise/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_facility_enterprise/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_facility_enterprise/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_facility_management": {
  "icon": "/modules/wt_facility_management/icon.png",
  "banner": "/modules/wt_facility_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_freight_forwarding": {
  "icon": "/modules/wt_freight_forwarding/icon.png",
  "banner": "/modules/wt_freight_forwarding/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_fuel_station": {
  "icon": "/modules/wt_fuel_station/icon.png",
  "banner": "/modules/wt_fuel_station/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_gantt_view": {
  "icon": "/modules/wt_gantt_view/icon.png",
  "banner": "/modules/wt_gantt_view/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_gantt_view/shot-1.jpg",
    "w": 1000,
    "h": 627
   },
   {
    "src": "/modules/wt_gantt_view/shot-2.jpg",
    "w": 1000,
    "h": 627
   },
   {
    "src": "/modules/wt_gantt_view/shot-3.jpg",
    "w": 1000,
    "h": 627
   }
  ]
 },
 "wt_grid_view": {
  "icon": "/modules/wt_grid_view/icon.png",
  "banner": "/modules/wt_grid_view/banner.jpg",
  "bannerW": 1000,
  "bannerH": 350,
  "shots": []
 },
 "wt_gym_management": {
  "icon": "/modules/wt_gym_management/icon.png",
  "banner": "/modules/wt_gym_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_gym_management/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_gym_management/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_gym_management/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ]
 },
 "wt_helpdesk": {
  "icon": "/modules/wt_helpdesk/icon.png",
  "banner": "/modules/wt_helpdesk/banner.jpg",
  "bannerW": 1000,
  "bannerH": 400,
  "shots": []
 },
 "wt_hospital_management": {
  "icon": "/modules/wt_hospital_management/icon.png",
  "banner": "/modules/wt_hospital_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": [
   {
    "src": "/modules/wt_hospital_management/shot-1.jpg",
    "w": 1000,
    "h": 613
   },
   {
    "src": "/modules/wt_hospital_management/shot-2.jpg",
    "w": 1000,
    "h": 613
   },
   {
    "src": "/modules/wt_hospital_management/shot-3.jpg",
    "w": 1000,
    "h": 613
   }
  ]
 },
 "wt_hospital_management_enterprise": {
  "icon": "/modules/wt_hospital_management_enterprise/icon.png",
  "banner": "/modules/wt_hospital_management_enterprise/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_hospital_management_enterprise/shot-1.jpg",
    "w": 1000,
    "h": 613
   },
   {
    "src": "/modules/wt_hospital_management_enterprise/shot-2.jpg",
    "w": 1000,
    "h": 613
   },
   {
    "src": "/modules/wt_hospital_management_enterprise/shot-3.jpg",
    "w": 1000,
    "h": 613
   }
  ]
 },
 "wt_hospital_management_ultimate": {
  "icon": "/modules/wt_hospital_management_ultimate/icon.png",
  "banner": "/modules/wt_hospital_management_ultimate/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_hospital_management_ultimate/shot-1.jpg",
    "w": 1000,
    "h": 613
   },
   {
    "src": "/modules/wt_hospital_management_ultimate/shot-2.jpg",
    "w": 1000,
    "h": 613
   },
   {
    "src": "/modules/wt_hospital_management_ultimate/shot-3.jpg",
    "w": 1000,
    "h": 613
   }
  ]
 },
 "wt_hotel_management": {
  "icon": "/modules/wt_hotel_management/icon.png",
  "banner": "/modules/wt_hotel_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": [
   {
    "src": "/modules/wt_hotel_management/shot-1.jpg",
    "w": 1000,
    "h": 613
   },
   {
    "src": "/modules/wt_hotel_management/shot-2.jpg",
    "w": 1000,
    "h": 613
   },
   {
    "src": "/modules/wt_hotel_management/shot-3.jpg",
    "w": 1000,
    "h": 613
   }
  ]
 },
 "wt_hr_referral_program": {
  "icon": "/modules/wt_hr_referral_program/icon.png",
  "banner": "/modules/wt_hr_referral_program/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_hrms_advances": {
  "icon": "/modules/wt_hrms_advances/icon.png",
  "banner": "/modules/wt_hrms_advances/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_advances/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_appraisal": {
  "icon": "/modules/wt_hrms_appraisal/icon.png",
  "banner": "/modules/wt_hrms_appraisal/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_appraisal/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_assets": {
  "icon": "/modules/wt_hrms_assets/icon.png",
  "banner": "/modules/wt_hrms_assets/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_assets/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_attendance": {
  "icon": "/modules/wt_hrms_attendance/icon.png",
  "banner": "/modules/wt_hrms_attendance/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_attendance/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_core": {
  "icon": "/modules/wt_hrms_core/icon.png",
  "banner": "/modules/wt_hrms_core/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_core/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_documents": {
  "icon": "/modules/wt_hrms_documents/icon.png",
  "banner": "/modules/wt_hrms_documents/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_documents/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_expense": {
  "icon": "/modules/wt_hrms_expense/icon.png",
  "banner": "/modules/wt_hrms_expense/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_expense/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_leave": {
  "icon": "/modules/wt_hrms_leave/icon.png",
  "banner": "/modules/wt_hrms_leave/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_leave/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_letters": {
  "icon": "/modules/wt_hrms_letters/icon.png",
  "banner": "/modules/wt_hrms_letters/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_letters/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_lifecycle": {
  "icon": "/modules/wt_hrms_lifecycle/icon.png",
  "banner": "/modules/wt_hrms_lifecycle/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_lifecycle/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_loans": {
  "icon": "/modules/wt_hrms_loans/icon.png",
  "banner": "/modules/wt_hrms_loans/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_loans/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_onboarding": {
  "icon": "/modules/wt_hrms_onboarding/icon.png",
  "banner": "/modules/wt_hrms_onboarding/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_hrms_onboarding/shot-1.jpg",
    "w": 1000,
    "h": 395
   },
   {
    "src": "/modules/wt_hrms_onboarding/shot-2.jpg",
    "w": 1000,
    "h": 417
   },
   {
    "src": "/modules/wt_hrms_onboarding/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_hrms_overtime": {
  "icon": "/modules/wt_hrms_overtime/icon.png",
  "banner": "/modules/wt_hrms_overtime/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_overtime/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_payroll": {
  "icon": "/modules/wt_hrms_payroll/icon.png",
  "banner": "/modules/wt_hrms_payroll/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_payroll/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_payroll_absence": {
  "icon": "/modules/wt_hrms_payroll_absence/icon.png",
  "banner": "/modules/wt_hrms_payroll_absence/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_hrms_payroll_absence/shot-1.jpg",
    "w": 1000,
    "h": 476
   },
   {
    "src": "/modules/wt_hrms_payroll_absence/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_hrms_payroll_absence/shot-3.jpg",
    "w": 1000,
    "h": 387
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_hrms_payroll_accounting": {
  "icon": "/modules/wt_hrms_payroll_accounting/icon.png",
  "banner": "/modules/wt_hrms_payroll_accounting/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_payroll_accounting/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_payroll_bank_files": {
  "icon": "/modules/wt_hrms_payroll_bank_files/icon.png",
  "banner": "/modules/wt_hrms_payroll_bank_files/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_payroll_bank_files/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_payroll_pk": {
  "icon": "/modules/wt_hrms_payroll_pk/icon.png",
  "banner": "/modules/wt_hrms_payroll_pk/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_payroll_pk/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_payroll_portal": {
  "icon": "/modules/wt_hrms_payroll_portal/icon.png",
  "banner": "/modules/wt_hrms_payroll_portal/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_payroll_portal/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_recruitment": {
  "icon": "/modules/wt_hrms_recruitment/icon.png",
  "banner": "/modules/wt_hrms_recruitment/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_hrms_recruitment/shot-1.jpg",
    "w": 1000,
    "h": 621
   },
   {
    "src": "/modules/wt_hrms_recruitment/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_hrms_recruitment/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_hrms_rewards": {
  "icon": "/modules/wt_hrms_rewards/icon.png",
  "banner": "/modules/wt_hrms_rewards/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_rewards/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_service_requests": {
  "icon": "/modules/wt_hrms_service_requests/icon.png",
  "banner": "/modules/wt_hrms_service_requests/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_service_requests/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_shifts": {
  "icon": "/modules/wt_hrms_shifts/icon.png",
  "banner": "/modules/wt_hrms_shifts/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_shifts/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_suite": {
  "icon": "/modules/wt_hrms_suite/icon.png",
  "banner": "/modules/wt_hrms_suite/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_hrms_suite/shot-1.jpg",
    "w": 1000,
    "h": 430
   },
   {
    "src": "/modules/wt_hrms_suite/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_hrms_suite/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_hrms_training": {
  "icon": "/modules/wt_hrms_training/icon.png",
  "banner": "/modules/wt_hrms_training/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_training/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_travel": {
  "icon": "/modules/wt_hrms_travel/icon.png",
  "banner": "/modules/wt_hrms_travel/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_travel/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_wfh": {
  "icon": "/modules/wt_hrms_wfh/icon.png",
  "banner": "/modules/wt_hrms_wfh/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_hrms_wfh/shot-1.jpg",
    "w": 1000,
    "h": 498
   }
  ]
 },
 "wt_hrms_workforce_structure": {
  "icon": "/modules/wt_hrms_workforce_structure/icon.png",
  "banner": "/modules/wt_hrms_workforce_structure/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_hrms_workforce_structure/shot-1.jpg",
    "w": 1000,
    "h": 449
   },
   {
    "src": "/modules/wt_hrms_workforce_structure/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_hrms_workforce_structure/shot-3.jpg",
    "w": 1000,
    "h": 220
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_import_export": {
  "icon": "/modules/wt_import_export/icon.png",
  "banner": "/modules/wt_import_export/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_import_export/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_import_export/shot-2.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_import_export/shot-3.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_insurance_broker": {
  "icon": "/modules/wt_insurance_broker/icon.png",
  "banner": "/modules/wt_insurance_broker/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_inventory_dashboard": {
  "icon": "/modules/wt_inventory_dashboard/icon.png",
  "banner": "/modules/wt_inventory_dashboard/banner.jpg",
  "bannerW": 628,
  "bannerH": 314,
  "shots": [
   {
    "src": "/modules/wt_inventory_dashboard/shot-1.jpg",
    "w": 1000,
    "h": 428
   },
   {
    "src": "/modules/wt_inventory_dashboard/shot-2.jpg",
    "w": 1000,
    "h": 425
   },
   {
    "src": "/modules/wt_inventory_dashboard/shot-3.jpg",
    "w": 1000,
    "h": 435
   }
  ]
 },
 "wt_jewelry_management": {
  "icon": "/modules/wt_jewelry_management/icon.png",
  "banner": "/modules/wt_jewelry_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_label_designer": {
  "icon": "/modules/wt_label_designer/icon.png",
  "banner": "/modules/wt_label_designer/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_label_designer/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_label_designer/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_label_designer/shot-3.jpg",
    "w": 479,
    "h": 318
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_labour_camp": {
  "icon": "/modules/wt_labour_camp/icon.png",
  "banner": "/modules/wt_labour_camp/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_labour_camp/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_labour_camp/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_labour_camp/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_late_payment_reminder": {
  "icon": "/modules/wt_late_payment_reminder/icon.png",
  "banner": "/modules/wt_late_payment_reminder/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": []
 },
 "wt_laundry_management": {
  "icon": "/modules/wt_laundry_management/icon.png",
  "banner": "/modules/wt_laundry_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_laundry_management/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_laundry_management/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_laundry_management/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ]
 },
 "wt_legal_practice": {
  "icon": "/modules/wt_legal_practice/icon.png",
  "banner": "/modules/wt_legal_practice/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_lims": {
  "icon": "/modules/wt_lims/icon.png",
  "banner": "",
  "shots": [
   {
    "src": "/modules/wt_lims/shot-1.jpg",
    "w": 1000,
    "h": 600
   },
   {
    "src": "/modules/wt_lims/shot-2.jpg",
    "w": 1000,
    "h": 600
   },
   {
    "src": "/modules/wt_lims/shot-3.jpg",
    "w": 1000,
    "h": 600
   }
  ]
 },
 "wt_map_view": {
  "icon": "/modules/wt_map_view/icon.png",
  "banner": "/modules/wt_map_view/banner.jpg",
  "bannerW": 1000,
  "bannerH": 350,
  "shots": []
 },
 "wt_marketing_automation": {
  "icon": "/modules/wt_marketing_automation/icon.png",
  "banner": "/modules/wt_marketing_automation/banner.jpg",
  "bannerW": 1000,
  "bannerH": 400,
  "shots": []
 },
 "wt_medical_billing": {
  "icon": "/modules/wt_medical_billing/icon.png",
  "banner": "/modules/wt_medical_billing/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_medical_billing/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_medical_billing/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_medical_billing/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_migration_base": {
  "icon": "/modules/wt_migration_base/icon.png",
  "banner": "/modules/wt_migration_base/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_migration_base/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_migration_base/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_migration_base/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_migration_quickbooks": {
  "icon": "/modules/wt_migration_quickbooks/icon.png",
  "banner": "/modules/wt_migration_quickbooks/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_migration_quickbooks/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_migration_quickbooks/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_migration_quickbooks/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_migration_tally": {
  "icon": "/modules/wt_migration_tally/icon.png",
  "banner": "/modules/wt_migration_tally/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_migration_tally/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_migration_tally/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_migration_tally/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_n8n_connector": {
  "icon": "/modules/wt_n8n_connector/icon.png",
  "banner": "/modules/wt_n8n_connector/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_n8n_connector/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_n8n_connector/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_n8n_connector/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_odoo_pos_delivery": {
  "icon": "/modules/wt_odoo_pos_delivery/icon.png",
  "banner": "/modules/wt_odoo_pos_delivery/banner.jpg",
  "bannerW": 1000,
  "bannerH": 333,
  "shots": []
 },
 "wt_order_line_numbers": {
  "icon": "/modules/wt_order_line_numbers/icon.png",
  "banner": "/modules/wt_order_line_numbers/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_order_line_numbers/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_partner_auto_ref": {
  "icon": "/modules/wt_partner_auto_ref/icon.png",
  "banner": "/modules/wt_partner_auto_ref/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_partner_auto_ref/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_payment_easypaisa": {
  "icon": "/modules/wt_payment_easypaisa/icon.png",
  "banner": "/modules/wt_payment_easypaisa/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_payment_easypaisa/shot-1.jpg",
    "w": 1000,
    "h": 418
   },
   {
    "src": "/modules/wt_payment_easypaisa/shot-2.jpg",
    "w": 1000,
    "h": 562
   },
   {
    "src": "/modules/wt_payment_easypaisa/shot-3.jpg",
    "w": 1000,
    "h": 405
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_payment_interswitch": {
  "icon": "/modules/wt_payment_interswitch/icon.png",
  "banner": "/modules/wt_payment_interswitch/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_payment_interswitch/shot-1.jpg",
    "w": 1000,
    "h": 500
   },
   {
    "src": "/modules/wt_payment_interswitch/shot-2.jpg",
    "w": 1000,
    "h": 500
   },
   {
    "src": "/modules/wt_payment_interswitch/shot-3.jpg",
    "w": 1000,
    "h": 389
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_payment_jazzcash": {
  "icon": "/modules/wt_payment_jazzcash/icon.png",
  "banner": "/modules/wt_payment_jazzcash/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_payment_jazzcash/shot-1.jpg",
    "w": 1000,
    "h": 415
   },
   {
    "src": "/modules/wt_payment_jazzcash/shot-2.jpg",
    "w": 1000,
    "h": 550
   },
   {
    "src": "/modules/wt_payment_jazzcash/shot-3.jpg",
    "w": 1000,
    "h": 403
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_payment_payfast_pk": {
  "icon": "/modules/wt_payment_payfast_pk/icon.png",
  "banner": "/modules/wt_payment_payfast_pk/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_payment_payfast_pk/shot-1.jpg",
    "w": 1000,
    "h": 512
   },
   {
    "src": "/modules/wt_payment_payfast_pk/shot-2.jpg",
    "w": 1000,
    "h": 550
   },
   {
    "src": "/modules/wt_payment_payfast_pk/shot-3.jpg",
    "w": 1000,
    "h": 403
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_payment_paymongo": {
  "icon": "/modules/wt_payment_paymongo/icon.png",
  "banner": "/modules/wt_payment_paymongo/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_payment_paymongo/shot-1.jpg",
    "w": 1000,
    "h": 667
   },
   {
    "src": "/modules/wt_payment_paymongo/shot-2.jpg",
    "w": 1000,
    "h": 528
   },
   {
    "src": "/modules/wt_payment_paymongo/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_payment_safepay": {
  "icon": "/modules/wt_payment_safepay/icon.png",
  "banner": "/modules/wt_payment_safepay/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_payment_safepay/shot-1.jpg",
    "w": 1000,
    "h": 399
   },
   {
    "src": "/modules/wt_payment_safepay/shot-2.jpg",
    "w": 1000,
    "h": 444
   },
   {
    "src": "/modules/wt_payment_safepay/shot-3.jpg",
    "w": 1000,
    "h": 399
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_payment_vipps_mobilepay": {
  "icon": "/modules/wt_payment_vipps_mobilepay/icon.png",
  "banner": "/modules/wt_payment_vipps_mobilepay/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_payment_vipps_mobilepay/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_payment_vipps_mobilepay/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_payment_vipps_mobilepay/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_plm_eco": {
  "icon": "/modules/wt_plm_eco/icon.png",
  "banner": "/modules/wt_plm_eco/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_plm_fabrication": {
  "icon": "/modules/wt_plm_fabrication/icon.png",
  "banner": "/modules/wt_plm_fabrication/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_plm_fabrication/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_plm_fabrication/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_plm_fabrication/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_pos_bridge": {
  "icon": "/modules/wt_pos_bridge/icon.png",
  "banner": "/modules/wt_pos_bridge/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_pos_bridge/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_pos_bridge/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_pos_bridge/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_pos_dashboard": {
  "icon": "/modules/wt_pos_dashboard/icon.png",
  "banner": "/modules/wt_pos_dashboard/banner.jpg",
  "bannerW": 730,
  "bannerH": 280,
  "shots": [
   {
    "src": "/modules/wt_pos_dashboard/shot-1.jpg",
    "w": 1000,
    "h": 458
   },
   {
    "src": "/modules/wt_pos_dashboard/shot-2.jpg",
    "w": 1000,
    "h": 479
   },
   {
    "src": "/modules/wt_pos_dashboard/shot-3.jpg",
    "w": 1000,
    "h": 449
   }
  ]
 },
 "wt_pos_kitchen_display": {
  "icon": "/modules/wt_pos_kitchen_display/icon.png",
  "banner": "/modules/wt_pos_kitchen_display/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_pos_saloon": {
  "icon": "/modules/wt_pos_saloon/icon.png",
  "banner": "/modules/wt_pos_saloon/banner.jpg",
  "bannerW": 628,
  "bannerH": 314,
  "shots": [
   {
    "src": "/modules/wt_pos_saloon/shot-1.jpg",
    "w": 1000,
    "h": 479
   },
   {
    "src": "/modules/wt_pos_saloon/shot-2.jpg",
    "w": 1000,
    "h": 481
   },
   {
    "src": "/modules/wt_pos_saloon/shot-3.jpg",
    "w": 1000,
    "h": 482
   }
  ]
 },
 "wt_pos_table_reservation": {
  "icon": "/modules/wt_pos_table_reservation/icon.png",
  "banner": "/modules/wt_pos_table_reservation/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_print_suite": {
  "icon": "/modules/wt_print_suite/icon.png",
  "banner": "/modules/wt_print_suite/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_print_suite/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_print_suite/shot-2.jpg",
    "w": 479,
    "h": 318
   },
   {
    "src": "/modules/wt_print_suite/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_printing_press": {
  "icon": "/modules/wt_printing_press/icon.png",
  "banner": "/modules/wt_printing_press/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_product_auto_sku": {
  "icon": "/modules/wt_product_auto_sku/icon.png",
  "banner": "/modules/wt_product_auto_sku/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_product_auto_sku/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_project_dashboard": {
  "icon": "/modules/wt_project_dashboard/icon.png",
  "banner": "/modules/wt_project_dashboard/banner.jpg",
  "bannerW": 628,
  "bannerH": 314,
  "shots": [
   {
    "src": "/modules/wt_project_dashboard/shot-1.jpg",
    "w": 1000,
    "h": 455
   }
  ]
 },
 "wt_project_pro": {
  "icon": "/modules/wt_project_pro/icon.png",
  "banner": "/modules/wt_project_pro/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_project_pro/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_project_pro/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_project_pro/shot-3.jpg",
    "w": 1000,
    "h": 500
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_project_pro_timesheet": {
  "icon": "/modules/wt_project_pro_timesheet/icon.png",
  "banner": "",
  "shots": [
   {
    "src": "/modules/wt_project_pro_timesheet/shot-1.jpg",
    "w": 1000,
    "h": 714
   },
   {
    "src": "/modules/wt_project_pro_timesheet/shot-2.jpg",
    "w": 1000,
    "h": 714
   },
   {
    "src": "/modules/wt_project_pro_timesheet/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ]
 },
 "wt_purchase_dashboard": {
  "icon": "/modules/wt_purchase_dashboard/icon.png",
  "banner": "/modules/wt_purchase_dashboard/banner.jpg",
  "bannerW": 628,
  "bannerH": 314,
  "shots": [
   {
    "src": "/modules/wt_purchase_dashboard/shot-1.jpg",
    "w": 1000,
    "h": 435
   }
  ]
 },
 "wt_pwa_push": {
  "icon": "/modules/wt_pwa_push/icon.png",
  "banner": "/modules/wt_pwa_push/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_pwa_push/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_pwa_push/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_pwa_push/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ]
 },
 "wt_queue_system": {
  "icon": "/modules/wt_queue_system/icon.png",
  "banner": "/modules/wt_queue_system/banner.jpg",
  "shots": [],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_quotation_followup": {
  "icon": "/modules/wt_quotation_followup/icon.png",
  "banner": "/modules/wt_quotation_followup/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_quotation_followup/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_quotation_followup/shot-2.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_quotation_followup/shot-3.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_real_estate": {
  "icon": "/modules/wt_real_estate/icon.png",
  "banner": "/modules/wt_real_estate/banner.jpg",
  "bannerW": 1000,
  "bannerH": 333,
  "shots": []
 },
 "wt_real_estate_developer": {
  "icon": "/modules/wt_real_estate_developer/icon.png",
  "banner": "/modules/wt_real_estate_developer/banner.jpg",
  "shots": [],
  "bannerW": 1000,
  "bannerH": 333
 },
 "wt_real_estate_enterprise": {
  "icon": "/modules/wt_real_estate_enterprise/icon.png",
  "banner": "/modules/wt_real_estate_enterprise/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_real_estate_enterprise/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_real_estate_enterprise/shot-2.jpg",
    "w": 1000,
    "h": 764
   },
   {
    "src": "/modules/wt_real_estate_enterprise/shot-3.jpg",
    "w": 1000,
    "h": 633
   }
  ],
  "bannerW": 1000,
  "bannerH": 333
 },
 "wt_real_estate_marketplace": {
  "icon": "/modules/wt_real_estate_marketplace/icon.png",
  "banner": "/modules/wt_real_estate_marketplace/banner.jpg",
  "shots": [],
  "bannerW": 1000,
  "bannerH": 333
 },
 "wt_real_estate_portal": {
  "icon": "/modules/wt_real_estate_portal/icon.png",
  "banner": "/modules/wt_real_estate_portal/banner.jpg",
  "shots": [],
  "bannerW": 1000,
  "bannerH": 333
 },
 "wt_recent_records": {
  "icon": "/modules/wt_recent_records/icon.png",
  "banner": "/modules/wt_recent_records/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": [
   {
    "src": "/modules/wt_recent_records/shot-1.jpg",
    "w": 1000,
    "h": 496
   }
  ]
 },
 "wt_rental_management": {
  "icon": "/modules/wt_rental_management/icon.png",
  "banner": "/modules/wt_rental_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_rental_website": {
  "icon": "/modules/wt_rental_website/icon.png",
  "banner": "/modules/wt_rental_website/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_restaurant_management": {
  "icon": "/modules/wt_restaurant_management/icon.png",
  "banner": "/modules/wt_restaurant_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_restaurant_management/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_restaurant_management/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_restaurant_management/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ]
 },
 "wt_salary_package_configurator": {
  "icon": "/modules/wt_salary_package_configurator/icon.png",
  "banner": "/modules/wt_salary_package_configurator/banner.jpg",
  "bannerW": 1000,
  "bannerH": 417,
  "shots": []
 },
 "wt_sale_dashboard": {
  "icon": "/modules/wt_sale_dashboard/icon.png",
  "banner": "/modules/wt_sale_dashboard/banner.jpg",
  "bannerW": 628,
  "bannerH": 314,
  "shots": [
   {
    "src": "/modules/wt_sale_dashboard/shot-1.jpg",
    "w": 1000,
    "h": 423
   },
   {
    "src": "/modules/wt_sale_dashboard/shot-2.jpg",
    "w": 1000,
    "h": 413
   },
   {
    "src": "/modules/wt_sale_dashboard/shot-3.jpg",
    "w": 1000,
    "h": 426
   }
  ]
 },
 "wt_sale_distributor": {
  "icon": "/modules/wt_sale_distributor/icon.png",
  "banner": "/modules/wt_sale_distributor/banner.jpg",
  "bannerW": 628,
  "bannerH": 314,
  "shots": [
   {
    "src": "/modules/wt_sale_distributor/shot-1.jpg",
    "w": 376,
    "h": 781
   },
   {
    "src": "/modules/wt_sale_distributor/shot-2.jpg",
    "w": 332,
    "h": 648
   },
   {
    "src": "/modules/wt_sale_distributor/shot-3.jpg",
    "w": 335,
    "h": 649
   }
  ]
 },
 "wt_sale_distributor_enterprise": {
  "icon": "/modules/wt_sale_distributor_enterprise/icon.png",
  "banner": "",
  "shots": []
 },
 "wt_sale_distributor_purchase": {
  "icon": "/modules/wt_sale_distributor_purchase/icon.png",
  "banner": "",
  "shots": []
 },
 "wt_sale_distributor_van": {
  "icon": "/modules/wt_sale_distributor_van/icon.png",
  "banner": "",
  "shots": []
 },
 "wt_sales_commission": {
  "icon": "/modules/wt_sales_commission/icon.png",
  "banner": "/modules/wt_sales_commission/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_sales_commission/shot-1.jpg",
    "w": 1000,
    "h": 627
   },
   {
    "src": "/modules/wt_sales_commission/shot-2.jpg",
    "w": 1000,
    "h": 627
   },
   {
    "src": "/modules/wt_sales_commission/shot-3.jpg",
    "w": 1000,
    "h": 627
   }
  ]
 },
 "wt_salon_management": {
  "icon": "/modules/wt_salon_management/icon.png",
  "banner": "/modules/wt_salon_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 333,
  "shots": []
 },
 "wt_school_academic_reports": {
  "icon": "/modules/wt_school_academic_reports/icon.png",
  "banner": "/modules/wt_school_academic_reports/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_school_academic_reports/shot-1.jpg",
    "w": 1000,
    "h": 381
   },
   {
    "src": "/modules/wt_school_academic_reports/shot-2.jpg",
    "w": 1000,
    "h": 460
   },
   {
    "src": "/modules/wt_school_academic_reports/shot-3.jpg",
    "w": 1000,
    "h": 284
   }
  ],
  "bannerW": 1000,
  "bannerH": 250
 },
 "wt_school_management": {
  "icon": "/modules/wt_school_management/icon.png",
  "banner": "/modules/wt_school_management/banner.jpg",
  "bannerW": 730,
  "bannerH": 280,
  "shots": []
 },
 "wt_shop_floor": {
  "icon": "/modules/wt_shop_floor/icon.png",
  "banner": "/modules/wt_shop_floor/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_shopify_connector": {
  "icon": "/modules/wt_shopify_connector/icon.png",
  "banner": "/modules/wt_shopify_connector/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_shopify_connector/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_shopify_connector/shot-2.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_shopify_connector/shot-3.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_show_record_id": {
  "icon": "/modules/wt_show_record_id/icon.png",
  "banner": "/modules/wt_show_record_id/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_show_record_id/shot-1.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_solar_epc": {
  "icon": "/modules/wt_solar_epc/icon.png",
  "banner": "/modules/wt_solar_epc/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_spa_pos": {
  "icon": "/modules/wt_spa_pos/icon.png",
  "banner": "/modules/wt_spa_pos/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_spa_pos/shot-1.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_spa_pos/shot-2.jpg",
    "w": 1000,
    "h": 635
   },
   {
    "src": "/modules/wt_spa_pos/shot-3.jpg",
    "w": 1000,
    "h": 635
   }
  ]
 },
 "wt_stock_aging": {
  "icon": "/modules/wt_stock_aging/icon.png",
  "banner": "/modules/wt_stock_aging/banner.jpg",
  "bannerW": 630,
  "bannerH": 320,
  "shots": []
 },
 "wt_tally_connector": {
  "icon": "/modules/wt_tally_connector/icon.png",
  "banner": "/modules/wt_tally_connector/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_tally_connector/shot-1.jpg",
    "w": 993,
    "h": 722
   },
   {
    "src": "/modules/wt_tally_connector/shot-2.jpg",
    "w": 993,
    "h": 722
   },
   {
    "src": "/modules/wt_tally_connector/shot-3.jpg",
    "w": 993,
    "h": 722
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_theme_clinic": {
  "icon": "/modules/wt_theme_clinic/icon.png",
  "banner": "/modules/wt_theme_clinic/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_construction": {
  "icon": "/modules/wt_theme_construction/icon.png",
  "banner": "/modules/wt_theme_construction/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_consulting": {
  "icon": "/modules/wt_theme_consulting/icon.png",
  "banner": "/modules/wt_theme_consulting/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_ecommerce": {
  "icon": "/modules/wt_theme_ecommerce/icon.png",
  "banner": "/modules/wt_theme_ecommerce/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_education": {
  "icon": "/modules/wt_theme_education/icon.png",
  "banner": "/modules/wt_theme_education/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_event": {
  "icon": "/modules/wt_theme_event/icon.png",
  "banner": "/modules/wt_theme_event/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_fashion": {
  "icon": "/modules/wt_theme_fashion/icon.png",
  "banner": "/modules/wt_theme_fashion/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_gym": {
  "icon": "/modules/wt_theme_gym/icon.png",
  "banner": "/modules/wt_theme_gym/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_hotel": {
  "icon": "/modules/wt_theme_hotel/icon.png",
  "banner": "/modules/wt_theme_hotel/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_lawfirm": {
  "icon": "/modules/wt_theme_lawfirm/icon.png",
  "banner": "/modules/wt_theme_lawfirm/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_ngo": {
  "icon": "/modules/wt_theme_ngo/icon.png",
  "banner": "/modules/wt_theme_ngo/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_photography": {
  "icon": "/modules/wt_theme_photography/icon.png",
  "banner": "/modules/wt_theme_photography/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_realestate": {
  "icon": "/modules/wt_theme_realestate/icon.png",
  "banner": "/modules/wt_theme_realestate/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_restaurant": {
  "icon": "/modules/wt_theme_restaurant/icon.png",
  "banner": "/modules/wt_theme_restaurant/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_saas": {
  "icon": "/modules/wt_theme_saas/icon.png",
  "banner": "/modules/wt_theme_saas/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_salon": {
  "icon": "/modules/wt_theme_salon/icon.png",
  "banner": "/modules/wt_theme_salon/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_theme_travel": {
  "icon": "/modules/wt_theme_travel/icon.png",
  "banner": "/modules/wt_theme_travel/banner.jpg",
  "bannerW": 1000,
  "bannerH": 500,
  "shots": []
 },
 "wt_tr_account": {
  "icon": "/modules/wt_tr_account/icon.png",
  "banner": "/modules/wt_tr_account/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_tr_account/shot-1.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_tr_edocument": {
  "icon": "/modules/wt_tr_edocument/icon.png",
  "banner": "/modules/wt_tr_edocument/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_tr_edocument/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_tr_edocument/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_tr_edocument/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_tr_efatura": {
  "icon": "/modules/wt_tr_efatura/icon.png",
  "banner": "/modules/wt_tr_efatura/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_tr_efatura/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_tr_efatura/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_tr_efatura/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_tr_eirsaliye": {
  "icon": "/modules/wt_tr_eirsaliye/icon.png",
  "banner": "/modules/wt_tr_eirsaliye/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_tr_eirsaliye/shot-1.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_tr_localization": {
  "icon": "/modules/wt_tr_localization/icon.png",
  "banner": "/modules/wt_tr_localization/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_tr_localization/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_tr_localization/shot-2.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_tr_suite": {
  "icon": "/modules/wt_tr_suite/icon.png",
  "banner": "/modules/wt_tr_suite/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_tr_suite/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_tr_suite/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_tr_suite/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_tr_tax": {
  "icon": "/modules/wt_tr_tax/icon.png",
  "banner": "/modules/wt_tr_tax/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_tr_tax/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_tr_tax/shot-2.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_transport_management": {
  "icon": "/modules/wt_transport_management/icon.png",
  "banner": "/modules/wt_transport_management/banner.jpg",
  "bannerW": 628,
  "bannerH": 315,
  "shots": [
   {
    "src": "/modules/wt_transport_management/shot-1.jpg",
    "w": 1000,
    "h": 650
   },
   {
    "src": "/modules/wt_transport_management/shot-2.jpg",
    "w": 1000,
    "h": 650
   },
   {
    "src": "/modules/wt_transport_management/shot-3.jpg",
    "w": 1000,
    "h": 650
   }
  ]
 },
 "wt_transport_management_enterprise": {
  "icon": "/modules/wt_transport_management_enterprise/icon.png",
  "banner": "/modules/wt_transport_management_enterprise/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_transport_management_enterprise/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_transport_management_enterprise/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_transport_management_enterprise/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 367
 },
 "wt_travel_agency": {
  "icon": "/modules/wt_travel_agency/icon.png",
  "banner": "/modules/wt_travel_agency/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_veterinary_management": {
  "icon": "/modules/wt_veterinary_management/icon.png",
  "banner": "/modules/wt_veterinary_management/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_veterinary_management/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_veterinary_management/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_veterinary_management/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ]
 },
 "wt_water_delivery": {
  "icon": "/modules/wt_water_delivery/icon.png",
  "banner": "/modules/wt_water_delivery/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": []
 },
 "wt_weighbridge": {
  "icon": "/modules/wt_weighbridge/icon.png",
  "banner": "/modules/wt_weighbridge/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_weighbridge/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_weighbridge/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_weighbridge/shot-3.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_whatsapp_connector": {
  "icon": "/modules/wt_whatsapp_connector/icon.png",
  "banner": "/modules/wt_whatsapp_connector/banner.jpg",
  "bannerW": 1000,
  "bannerH": 367,
  "shots": [
   {
    "src": "/modules/wt_whatsapp_connector/shot-1.jpg",
    "w": 1000,
    "h": 627
   },
   {
    "src": "/modules/wt_whatsapp_connector/shot-2.jpg",
    "w": 1000,
    "h": 313
   },
   {
    "src": "/modules/wt_whatsapp_connector/shot-3.jpg",
    "w": 1000,
    "h": 313
   }
  ]
 },
 "wt_whatsapp_otp_odoo": {
  "icon": "/modules/wt_whatsapp_otp_odoo/icon.png",
  "banner": "/modules/wt_whatsapp_otp_odoo/banner.jpg",
  "bannerW": 1000,
  "bannerH": 333,
  "shots": []
 },
 "wt_work_tracker": {
  "icon": "/modules/wt_work_tracker/icon.png",
  "banner": "/modules/wt_work_tracker/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_work_tracker/shot-1.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_work_tracker/shot-2.jpg",
    "w": 1000,
    "h": 625
   },
   {
    "src": "/modules/wt_work_tracker/shot-3.jpg",
    "w": 649,
    "h": 545
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_work_tracker_attendance": {
  "icon": "/modules/wt_work_tracker_attendance/icon.png",
  "banner": "",
  "shots": []
 },
 "wt_work_tracker_project": {
  "icon": "/modules/wt_work_tracker_project/icon.png",
  "banner": "",
  "shots": []
 },
 "wt_work_tracker_project_pro": {
  "icon": "/modules/wt_work_tracker_project_pro/icon.png",
  "banner": "",
  "shots": []
 },
 "wt_work_tracker_timesheet": {
  "icon": "/modules/wt_work_tracker_timesheet/icon.png",
  "banner": "",
  "shots": []
 },
 "wt_zkteco_adms": {
  "icon": "/modules/wt_zkteco_adms/icon.png",
  "banner": "/modules/wt_zkteco_adms/banner.jpg",
  "shots": [
   {
    "src": "/modules/wt_zkteco_adms/shot-1.jpg",
    "w": 1000,
    "h": 411
   },
   {
    "src": "/modules/wt_zkteco_adms/shot-2.jpg",
    "w": 1000,
    "h": 625
   }
  ],
  "bannerW": 1000,
  "bannerH": 500
 },
 "wt_zkteco_bridge": {
  "icon": "/modules/wt_zkteco_bridge/icon.png",
  "banner": "/modules/wt_zkteco_bridge/banner.jpg",
  "shots": [],
  "bannerW": 1000,
  "bannerH": 500
 }
};
