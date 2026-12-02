import type { WatchlistSortMode } from '../types/watchlist.types.ts';

/**
 * 自选股常量
 */

/** 默认自选分组 id（固定值，不可删除） */
export const DEFAULT_GROUP_ID = 'default';

/** 默认自选分组名称 */
export const DEFAULT_GROUP_NAME = '默认分组';

/** 账本联动分组 id：当前持仓（内容从本地投资账本流水回放，用户不可改名 / 增删个股） */
export const HOLDING_GROUP_ID_CURRENT = 'holding-current';

/** 账本联动分组 id：历史持有（已清仓标的，同上） */
export const HOLDING_GROUP_ID_HISTORY = 'holding-history';

/** 账本联动分组名称：当前持仓 */
export const HOLDING_GROUP_NAME_CURRENT = '当前持仓';

/** 账本联动分组名称：历史持有 */
export const HOLDING_GROUP_NAME_HISTORY = '历史持有';

/**
 * 受保护分组 id 全集（默认组 + 两个账本联动组）
 *
 * 保护语义：不可重命名、不可删除、不可手工增删个股（账本联动组的内容只随
 * 账本流水刷新）；分组设置里仍可拖动位置与勾选显隐
 */
export const WATCHLIST_PROTECTED_GROUP_IDS: readonly string[] = [
  DEFAULT_GROUP_ID,
  HOLDING_GROUP_ID_CURRENT,
  HOLDING_GROUP_ID_HISTORY,
];

/** 账本联动分组空态文案（key 与 HOLDING_GROUP_ID_* 对应；非联动组查不到回落普通文案） */
export const HOLDING_GROUP_EMPTY_TEXT: Record<string, string> = {
  [HOLDING_GROUP_ID_CURRENT]: '暂无在持标的\n在「账户分析」同步账本后自动显示',
  [HOLDING_GROUP_ID_HISTORY]: '暂无已清仓标的\n在「账户分析」同步账本后自动显示',
};

/** 普通分组空态文案（看板空列引导，与账本联动组空态区分） */
export const WATCHLIST_GROUP_EMPTY_TEXT = '空分组\n拖拽股票卡片到这里';

/** 账本联动分组刷新失败浮窗文案 */
export const HOLDING_SNAPSHOT_FAILED_NOTIFY = {
  title: '持仓分组刷新失败',
  body: '读取本地账本流水失败，分组内容保持上次结果',
} as const;

/** 账本联动分组列头刷新按钮提示文案（2026-12-02 王总指定：手动重放入口） */
export const WATCHLIST_HOLDING_REFRESH_TITLE =
  '刷新持仓分组（重新读取本地账本缓存，不触发上游同步）';

/** 自选股卡片标签圆点提示文案（与盯盘小组件气泡的圆点口径一致） */
export const WATCHLIST_TAG_DOT_TITLE = '点击切换分类颜色（持仓 / 关注 / 其他）';

/** 自选股表格「分组」列：多个分组名称间的分隔符 */
export const WATCHLIST_GROUP_NAME_SEPARATOR = '，';

/** 删除分组的确认文案 */
export const REMOVE_GROUP_CONFIRM_TEXT = '确认删除该分组？组内自选股将一并移除';

/** 看板卡片跨分组拖拽的 Sortable group 名（同名 group 之间可互相拖入 / 拖出） */
export const WATCHLIST_GROUP_DRAG_GROUP = 'watchlist-groups';

/** 看板卡片拖拽排序的动画时长（毫秒） */
export const WATCHLIST_GROUP_DRAG_ANIMATION_MS = 150;

/** 看板分组内排序模式（custom = 自定义拖拽顺序，asc / desc = 按涨跌幅） */
export const WATCHLIST_SORT_MODES = ['custom', 'asc', 'desc'] as const;

/**
 * 分组排序缺省模式（2026-11-10 王总指定：默认按涨跌幅从高到低）。
 * 分组未存过 sortMode（含旧数据）时按此兜底
 */
export const WATCHLIST_DEFAULT_SORT_MODE: WatchlistSortMode = 'desc';

/** 看板分组内排序 icon 点击时的循环顺序（自定义 → 升序 → 降序 → 自定义） */
export const WATCHLIST_SORT_MODE_CYCLE: readonly WatchlistSortMode[] = [
  'custom',
  'asc',
  'desc',
];

/** 看板分组内排序 icon 的提示文案（key 与 WATCHLIST_SORT_MODES 一一对应） */
export const WATCHLIST_SORT_MODE_TITLE: Record<WatchlistSortMode, string> = {
  custom: '按涨跌幅升序排序',
  asc: '按涨跌幅降序排序',
  desc: '恢复自定义排序',
};

/** 看板分组内排序 icon（key 与 WATCHLIST_SORT_MODES 一一对应，MenuIcon 图标 key） */
export const WATCHLIST_SORT_MODE_ICON: Record<WatchlistSortMode, string> = {
  custom: 'sortCustom',
  asc: 'sortAsc',
  desc: 'sortDesc',
};

/**
 * 合法自选符号形态（sh600519 / sz000001 / bj430047 / hk00700 / usAAPL）
 *
 * 用于落库前校验与历史脏数据清理：早期版本把 NormalizedSymbol 对象
 * `String()` 成了 `"[object Object]"`，这类条目取不到行情（整行 `--`），
 * 载入时必须剔除（见 stores/watchlist.ts afterHydrate）
 */
export const WATCHLIST_SYMBOL_PATTERN = /^(sh|sz|bj|hk|us)[0-9A-Za-z.]+$/;

// ---------- 批量添加股票（弹窗粘贴代码） ----------

/** 批量添加：单次最多接受的代码个数（超出在弹窗内拦下，不请求上游） */
export const BATCH_ADD_MAX_COUNT = 50;

/**
 * 批量添加：代码分隔符 = 中英文逗号 / 顿号 / 分号 / 任意空白（含换行、制表符）
 *
 * 中文输入法下用户几乎必然打出全角逗号「，」或顿号「、」；从表格 / 网页复制的
 * 代码列则常按换行或制表符分隔 —— 一并当分隔符，用户不必回头手改标点。
 */
export const BATCH_ADD_SPLITTER = /[,，、;；\s]+/;

/** 批量添加：单个代码查不到的浮窗文案模板（`{code}` 替换为用户原始输入） */
export const BATCH_ADD_MISSING_TEMPLATE = '查询不到 {code} 股票';

/** 批量添加：多个代码查不到时合并成一条的浮窗文案模板（`{count}` / `{codes}`） */
export const BATCH_ADD_MISSING_MULTI_TEMPLATE = '查询不到 {count} 只股票：{codes}';

/** 批量添加：合并提示时最多列出几个代码（其余以「等」省略） */
export const BATCH_ADD_MISSING_DETAIL_MAX = 3;

/** 批量添加：入库成功后的浮窗文案模板（`{count}` / `{group}`） */
export const BATCH_ADD_SUCCESS_TEMPLATE = '已添加 {count} 只股票到「{group}」';

/** 批量添加：一个都没入库（全在当前分组里）时的浮窗文案模板（`{count}` / `{group}`） */
export const BATCH_ADD_EXISTS_TEMPLATE = '{count} 只股票已在「{group}」中';

/** 批量添加：有代码已在当前分组被跳过时的浮窗补充说明模板（`{skipped}`） */
export const BATCH_ADD_SKIPPED_TEMPLATE = '{skipped} 只已在当前分组，已跳过';

/** 批量添加：校验请求失败时弹窗内的提示文案（不关弹窗，用户可重试） */
export const BATCH_ADD_FAILED_TEXT = '查询失败，请稍后重试';

/** 自选盯盘插件 id（「盯盘」行操作的归属插件；宿主据它判断委托插件还是提示安装） */
export const WATCH_PLUGIN_ID = 'dsh-sidebar-watch';

/** 盯盘插件缺席时点「盯盘」的浮窗文案 */
export const WATCH_PLUGIN_MISSING_NOTIFY = {
  title: '尚未安装盯盘插件',
  body: '请先到「插件工坊」安装并启用「自选盯盘」，再来添加盯盘',
} as const;
