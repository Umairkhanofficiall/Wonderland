import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const AutoLoginIcon = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <G fill="#0B6FD1" clipPath="url(#a)">
      <Path d="M19.5 22.5h-9A1.5 1.5 0 0 1 9 21v-2.25h1.5V21h9V3h-9v2.25H9V3a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 21 3v18a1.5 1.5 0 0 1-1.5 1.5Z" />
      <Path d="m10.943 15.443 2.684-2.693H3v-1.5h10.627l-2.684-2.693L12 7.5l4.5 4.5-4.5 4.5-1.057-1.057Z" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default AutoLoginIcon
