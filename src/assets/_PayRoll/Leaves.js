import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"
const LeavesIcon = (props) => (
  <Svg
    width={48}
    height={48}
    fill="none"
    {...props}
  >
    <Rect width={48} height={48} fill="#F5F0FF" rx={24} />
    <Path
      stroke="#6E39CB"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.4}
      d="M29.334 30.667H20M29.334 25.334h-4"
    />
    <Path
      stroke="#6E39CB"
      strokeLinejoin="round"
      strokeWidth={2.4}
      d="M35.334 26.667c0 5.028 0 7.542-1.66 9.104-1.66 1.563-4.331 1.563-9.674 1.563h-1.03c-4.348 0-6.523 0-8.032-1.064a5.51 5.51 0 0 1-1.14-1.074c-1.131-1.42-1.131-3.467-1.131-7.56v-3.393c0-3.951 0-5.927.625-7.505 1.005-2.536 3.131-4.537 5.826-5.483 1.676-.588 3.775-.588 7.973-.588 2.399 0 3.598 0 4.556.336 1.54.54 2.755 1.684 3.33 3.133.357.902.357 2.03.357 4.288v8.243Z"
    />
    <Path
      stroke="#6E39CB"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.4}
      d="M12.667 24a4.444 4.444 0 0 1 4.444-4.444c.888 0 1.934.155 2.798-.076a2.222 2.222 0 0 0 1.571-1.571c.231-.863.076-1.91.076-2.798A4.444 4.444 0 0 1 26 10.667"
    />
  </Svg>
)
export default LeavesIcon
