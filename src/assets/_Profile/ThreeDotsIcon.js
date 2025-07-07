import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const ThreeDotsIcon = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={19}
    height={19}
    fill="none"
    {...props}
  >
    <G
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      clipPath="url(#a)"
    >
      <Path d="M3.958 10.292a.792.792 0 1 0 0-1.584.792.792 0 0 0 0 1.584ZM9.5 10.292a.792.792 0 1 0 0-1.584.792.792 0 0 0 0 1.584ZM15.042 10.292a.792.792 0 1 0 0-1.584.792.792 0 0 0 0 1.584Z" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h19v19H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default ThreeDotsIcon

