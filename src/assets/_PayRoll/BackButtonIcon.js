import * as React from "react"
import Svg, { Path } from "react-native-svg"
const BackButtonIcon = (props) => (
  <Svg
    width={32}
    height={32}
    fill="none"
    {...props}
  >
    <Path
      stroke="#C5C7D0"
      d="M.5 4A3.5 3.5 0 0 1 4 .5h24A3.5 3.5 0 0 1 31.5 4v24a3.5 3.5 0 0 1-3.5 3.5H4A3.5 3.5 0 0 1 .5 28V4Z"
    />
    <Path
      fill="#676879"
      fillRule="evenodd"
      d="M18.354 11.646a.5.5 0 0 1 0 .708l-3.53 3.528-.116.118.117.118 3.529 3.528a.5.5 0 0 1-.708.708l-3.528-3.529-.016-.016a3.225 3.225 0 0 1-.278-.302.826.826 0 0 1-.186-.507c0-.222.096-.39.186-.507.076-.1.18-.205.278-.302l.016-.016 3.528-3.529a.5.5 0 0 1 .707 0Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default BackButtonIcon
