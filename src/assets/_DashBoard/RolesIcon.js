import * as React from "react"
import Svg, { Path } from "react-native-svg"
const PlusIcon = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      d="M8.531 17.063A8.53 8.53 0 1 1 8.531 0a8.53 8.53 0 0 1 0 17.061Zm0-15.75a7.219 7.219 0 1 0 0 14.437 7.219 7.219 0 0 0 0-14.438Z"
    />
    <Path
      fill="#fff"
      d="M8.531 13.125a.656.656 0 0 1-.656-.656V4.594a.656.656 0 1 1 1.313 0v7.875a.656.656 0 0 1-.657.656Z"
    />
    <Path
      fill="#fff"
      d="M12.469 9.188H4.594a.656.656 0 1 1 0-1.313h7.875a.656.656 0 0 1 0 1.313Z"
    />
  </Svg>
)

export default PlusIcon
