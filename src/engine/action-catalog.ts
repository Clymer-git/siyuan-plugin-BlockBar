/* =============================================================================
 * 动作目录 + 默认布局（唯一权威定义）
 *
 * 设计约束（2026-12-13 定）：
 *   · 默认布局**只描述**「选哪些动作、什么顺序、开没开」，
 *     动作的名称 / 图标 / 子项参数一律从动作目录取（PANEL_META / PANEL_PRESETS /
 *     ACTION_NAMES / SETTING_ITEMS），这里不重复任何动作属性；
 *   · 这里的 id 必须是稳定的语义 id（insert / datetime / bazaar…），
 *     不允许出现导出配置时随机生成的 `btnxxxx` / `chxxxx`；
 *   · 新增或调整默认布局 = 只改 DEFAULT_LAYOUT，不需要同步改第二处。
 *
 * 面板子项按 **builtinId** 引用（与新建按钮时选动作的写法一致），
 * 物化时会从 PANEL_PRESETS 取回名称 / 图标，缺项直接抛错（fail-fast）。
 * ========================================================================== */

export interface IActionMeta {
    /** 面板按钮的显示名（中文兜底；渲染时仍会被思源语言包覆盖同名项） */
    label: string;
    /** 顶层按钮图标（思源图标 id 或 style:xxx 色块） */
    icon: string;
}

/** 面板类动作：引擎 PANEL_PRESETS 的 key → 名称 / 图标 */
export const PANEL_META: Record<string, IActionMeta> = {
    headingPanel: {label: "标题", icon: "iconH1"},
    listPanel: {label: "列表", icon: "iconList"},
    insertPanel: {label: "插入", icon: "iconDownload"},
    quotePanel: {label: "引述", icon: "iconQuote"},
    tablePanel: {label: "表格", icon: "iconTable"},
    blockPanel: {label: "块", icon: "iconSuper"},
    stylePanel: {label: "样式", icon: "style:info"},
    mathPanel: {label: "公式", icon: "iconMath"},
    diagramPanel: {label: "图表", icon: "iconLayoutGrid"},
    tabsPanel: {label: "页签", icon: "iconTabs"}
};

/** 可作为顶层按钮的非面板动作：只需补图标，名称取动作语言包（canonName） */
export const ACTION_ICONS: Record<string, string> = {
    datetimePanel: "iconCalendarClock"
};

/**
 * 一条默认按钮：
 *   panel   + 可选 actions → 面板；不给 actions 表示用该面板预设的全部子项
 *   action                 → 顶层单动作（builtin）
 *   setting                → 思源设置项（settingId）
 */
export interface ILayoutButton {
    /** 稳定语义 id，用户导出的配置里也是这个值 */
    id: string;
    panel?: string;
    actions?: string[];
    action?: string;
    setting?: string;
    enabled?: boolean;
}

/** 首次安装是否显示工具条末尾的设置齿轮 */
export const DEFAULT_SETTINGS_ENTRY = true;

/** 兼容迁移的版本号：改动兼容项时 +1，引擎据此只跑一次 */
export const CONFIG_MIGRATION_VERSION = 1;

/**
 * 首次安装的默认布局。
 * 顺序、子项取舍、启停状态即产品默认行为，调整请只改这里。
 */
export const DEFAULT_LAYOUT: ILayoutButton[] = [
    {id: "heading", panel: "headingPanel", enabled: true},
    {id: "list", panel: "listPanel", enabled: true},
    {
        id: "insert", panel: "insertPanel", enabled: true,
        actions: ["image", "asset", "imgUrl", "videoUrl", "audioUrl", "template"]
    },
    {id: "quote", panel: "quotePanel", enabled: true},
    {id: "table", panel: "tablePanel", enabled: true},
    {
        id: "block", panel: "blockPanel", enabled: true,
        actions: ["superBlockCol", "superBlockRow", "tabs", "mindmap", "code", "html"]
    },
    {id: "math", panel: "mathPanel", enabled: true},
    {id: "datetime", action: "datetimePanel", enabled: true},
    {id: "tabs", setting: "menuTabs", enabled: false},
    {id: "style", panel: "stylePanel", enabled: false},
    {id: "diagram", panel: "diagramPanel", enabled: false},
    {id: "bazaar", setting: "menuConfigBazaar", enabled: false},
    {id: "safeQuit", setting: "menuSafeQuit", enabled: false}
];
