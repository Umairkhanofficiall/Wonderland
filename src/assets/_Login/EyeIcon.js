import * as React from "react"
import Svg, { Path } from "react-native-svg"
const EyeCloseIcon = (props) => (
  <Svg
    width={23}
    height={23}
    fill="none"
    {...props}
  >
    <Path
      fill="#878787"
      d="M15.094 11.5a3.594 3.594 0 1 1-7.189 0 3.594 3.594 0 0 1 7.189 0Z"
    />
    <Path
      fill="#878787"
      d="M0 11.5s4.313-7.906 11.5-7.906C18.688 3.594 23 11.5 23 11.5s-4.313 7.906-11.5 7.906C4.312 19.406 0 11.5 0 11.5Zm11.5 5.031a5.03 5.03 0 1 0 0-10.061 5.03 5.03 0 0 0 0 10.061Z"
    />
  </Svg>
)
export default EyeCloseIcon
