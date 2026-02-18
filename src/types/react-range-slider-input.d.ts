declare module "react-range-slider-input" {
  import * as React from "react";

  type RangeSliderProps = {
    min?: number;
    max?: number;
    step?: number | string;
    value?: number[];
    defaultValue?: number[];
    onInput?: (values: number[]) => void;
    className?: string;
  };

  const RangeSlider: React.FC<RangeSliderProps>;

  export default RangeSlider;
}

