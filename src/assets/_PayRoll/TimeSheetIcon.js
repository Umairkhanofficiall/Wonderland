import * as React from "react"
import Svg, { Path } from "react-native-svg"
const TimeSheetIcon = (props) => (
  <Svg
    width={48}
    height={48}
    fill="none"
    {...props}
  >
    <Path
      fill="#F5F0FF"
      d="M0 24C0 10.745 10.745 0 24 0s24 10.745 24 24-10.745 24-24 24S0 37.255 0 24Z"
    />
    <Path
      stroke="#6E39CB"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.4}
      d="M19.692 11.333c-.362.13-.718.274-1.066.432m-3.393 2.19c-.302.264-.592.542-.869.831m-2.322 3.3a13.17 13.17 0 0 0-.649 1.543m-.705 3.56c-.03.519-.028 1.048.003 1.567m.734 3.598c.177.499.383.984.617 1.454m2.212 3.183c.326.349.67.68 1.032.995m3.082 2.023c.526.252 1.071.472 1.632.658"
    />
    <Path
      stroke="#6E39CB"
      strokeLinecap="round"
      strokeWidth={2.4}
      d="M24 37.333c7.364 0 13.333-5.97 13.333-13.333 0-7.364-5.97-13.333-13.333-13.333"
    />
    <Path
      stroke="#6E39CB"
      strokeLinecap="round"
      strokeWidth={2.4}
      d="M24 26a2 2 0 1 0 0-4m0 4a2 2 0 1 1 0-4m0 4v3.333M24 22v-6"
    />
  </Svg>
)
export default TimeSheetIcon
