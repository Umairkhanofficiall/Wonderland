import * as React from "react"
import Svg, { Path } from "react-native-svg"
const CrossIcon = (props) => (
  <Svg
    width={19}
    height={19}
    fill="none"
    {...props}
  >
    <Path
      fill="#000"
      fillRule="evenodd"
      d="M16.452 2.548a.593.593 0 0 1 0 .841L3.389 16.452a.594.594 0 0 1-.84-.841L15.61 2.548a.594.594 0 0 1 .84 0Z"
      clipRule="evenodd"
    />
    <Path
      fill="#000"
      fillRule="evenodd"
      d="M2.548 2.548a.594.594 0 0 0 0 .841l13.063 13.063a.594.594 0 1 0 .84-.841L3.39 2.548a.594.594 0 0 0-.84 0Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default CrossIcon
