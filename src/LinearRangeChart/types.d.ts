type twoParameterArray = [number, number];
/** RulerSettingType  */
interface RulerSettingType {
  step?: number;
  degree?: number;
  className?: string;
  rulerClassName?: string;
  threshold?: boolean;
}
/**  ThresholdSettingType */

interface ThresholdSettingType {
  thresholdStartClassName?: string;
  thresholdEndClassName?: string;
  thresholdStartLabel?: string;
  thresholdEndLabel?: string;
}
/** ExchengeSettingType */

interface ExchengeSettingType {
  exchengeStartClassName?: string;
  exchengeEndClassName?: string;
  exchengeStartLabel?: string;
  exchengeEndLabel?: string;
}
/**  BoundarySettingType */

interface BoundarySettingType {
  boundaryStartClassName?: string;
  boundaryEndClassName?: string;
  boundaryStartLabel?: string;
  boundaryEndLabel?: string;
}
/**  OriginSettingType */

interface OriginSettingType {
  className?: string;
}

/**
 *  Icons Type
 */
interface FooterSettingType {
  className?: string;
}
interface StartEndIcon {
  start: JSX.Element;
  end: JSX.Element;
}

interface ILinearRangeChartApi {
  /**
   * BOOLEAN
   */
  footer?: boolean;
  demo?: boolean;
  rtl?: boolean;
  ruler?: boolean;
  positiveColor?: string;
  negativeColor?: string;

  /**
   * DATA
   */
  thresholdData: twoParameterArray;
  boundaryData: twoParameterArray;
  exchangeData: twoParameterArray;
  originData: number;

  /**
   * SETTING
   */

  rulerSetting?: RulerSettingType;
  thresholdSetting?: ThresholdSettingType;
  boundarySetting?: BoundarySettingType;
  originSetting?: OriginSettingType;
  exchangeSetting?: ExchengeSettingType;
  footerSetting?: FooterSettingType;
  /**
   *  Icons
   */
  thresholdIcons?: StartEndIcon;
  originIcons?: JSX.Element;
  boundaryIcons?: StartEndIcon;
  exchengeIcons?: StartEndIcon;
}
