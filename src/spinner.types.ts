/** 加载指示属性。 */
export interface Props {
  /**
   * 尺寸档位或像素值。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg' | number;
  /**
   * 形态：环形或三点。
   * @default 'line'
   */
  variant?: 'line' | 'point';
  /** 颜色；仅接受 `--uilo-*` token 变量。 */
  color?: string;
  /**
   * 无障碍标签。
   * @default ''
   */
  label?: string;
}

/** 加载指示暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
}
