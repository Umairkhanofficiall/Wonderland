import * as React from "react"
import Svg, { Path } from "react-native-svg"
const MenuIconWhite = (props) => (
  <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      d="M3 7.5h18a1.5 1.5 0 0 0 0-3H3a1.5 1.5 0 0 0 0 3Zm18 3H3a1.5 1.5 0 0 0 0 3h18a1.5 1.5 0 0 0 0-3Zm0 6H3a1.5 1.5 0 0 0 0 3h18a1.5 1.5 0 0 0 0-3Z"
    />
  </Svg>
)

export default MenuIconWhite
