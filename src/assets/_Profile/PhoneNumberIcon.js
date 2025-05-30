import * as React from "react"
import Svg, { Path } from "react-native-svg"
const PhneNumberIcon = (props) => (
  <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      fill="#0B6FD1"
      d="M7.5 24h9a3 3 0 0 0 3-3V3a3 3 0 0 0-3-3h-9a3 3 0 0 0-3 3v18a3 3 0 0 0 3 3ZM6 3h12v18H6V3Z"
    />
  </Svg>
)
export default PhneNumberIcon
