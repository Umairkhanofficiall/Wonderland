import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const ArrowRightIcon = (props) => (
  <Svg
    width={28}
    height={35}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#065DB3"
        d="m8.75 7.889 1.132-1.327L19.25 17.5 9.882 28.438l-1.132-1.32 8.23-9.618-8.23-9.611Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 35V0h28v35z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default ArrowRightIcon
