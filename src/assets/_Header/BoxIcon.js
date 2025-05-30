import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const BoxIcon = (props) => (
  <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <G
      stroke="#0B6FD1"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      clipPath="url(#a)"
    >
      <Path d="M11.999.75.749 5.25l11.25 4.5 11.25-4.5-11.25-4.5Z" />
      <Path d="M.749 5.25v13.5l11.25 4.5V9.75L.749 5.25Z" />
      <Path d="M23.249 5.25v13.5l-11.25 4.5V9.75l11.25-4.5ZM18.187 7.275l-11.25-4.5M20.624 16.5l-1.875.75" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)

export default BoxIcon
