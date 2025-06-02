import * as React from "react"
import Svg, { Path } from "react-native-svg"
const BackHeaderIcon = (props) => (
  <Svg
    width={30}
    height={31}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      d="M26.25 14.208H8.018l6.616-6.836-1.768-1.827L3.233 15.5l9.633 9.955 1.768-1.826-6.616-6.837H26.25v-2.584Z"
    />
  </Svg>
)
export default BackHeaderIcon
