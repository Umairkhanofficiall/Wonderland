import * as React from "react"
import Svg, { Path } from "react-native-svg"
const ExpenseIcon = (props) => (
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
      strokeWidth={2.4}
      d="M33.333 33.333c.459-.066.904-.15 1.334-.25.788-.182 1.182-.273 1.654-.65.27-.214.606-.64.754-.953.258-.548.258-1.08.258-2.143V14.854c0-1.325-1.386-2.234-2.666-1.938-1.227.283-2.58.44-4 .44-2.557 0-4.89-.508-6.667-1.345-1.777-.837-4.11-1.344-6.667-1.344-1.42 0-2.773.157-4 .44-.788.182-1.182.273-1.654.65-.27.215-.606.64-.754.953-.258.548-.258 1.08-.258 2.143v14.484c0 1.324 1.386 2.233 2.666 1.938.43-.1.875-.183 1.334-.25"
    />
    <Path
      stroke="#6E39CB"
      strokeWidth={2.4}
      d="M27.333 22a3.333 3.333 0 1 0-6.666 0 3.333 3.333 0 0 0 6.666 0Z"
    />
    <Path
      stroke="#6E39CB"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3.2}
      d="M15.333 20.667v-.012M32.667 23.344v-.012"
    />
    <Path
      stroke="#6E39CB"
      strokeLinecap="round"
      strokeWidth={2.4}
      d="M24 37.333V32m-5.333 1.333v-2.666M29.333 36v-2.667"
    />
  </Svg>
)
export default ExpenseIcon
