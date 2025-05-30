import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const FaceIDIcon = (props) => (
  <Svg
    width={22}
    height={22}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#0B6FD1"
        fillRule="evenodd"
        d="M3.667 1.467a2.2 2.2 0 0 0-2.2 2.2v3.666H0V3.667A3.667 3.667 0 0 1 3.667 0h3.666v1.467H3.667Zm14.666 0h-3.666V0h3.666A3.667 3.667 0 0 1 22 3.667v3.666h-1.467V3.667a2.2 2.2 0 0 0-2.2-2.2Zm-11 7.333H5.867V7.333h1.466V8.8Zm8.8 0h-1.466V7.333h1.466V8.8Zm-8.946 3.96c1.906 2.542 5.72 2.542 7.626 0l1.174.88c-2.494 3.325-7.48 3.325-9.974 0l1.174-.88ZM0 18.333v-3.666h1.467v3.666a2.2 2.2 0 0 0 2.2 2.2h3.666V22H3.667A3.667 3.667 0 0 1 0 18.333Zm22-3.666v3.666A3.667 3.667 0 0 1 18.333 22h-3.666v-1.467h3.666a2.2 2.2 0 0 0 2.2-2.2v-3.666H22Z"
        clipRule="evenodd"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h22v22H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default FaceIDIcon
