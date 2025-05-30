import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const EmailIconBlue = (props) => (
  <Svg
    width={26}
    height={21}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#0B6FD1"
        d="M26 2.465C26 1.104 24.863 0 23.46 0H2.54C1.137 0 0 1.104 0 2.465v16.07C0 19.896 1.137 21 2.54 21h20.92c1.403 0 2.54-1.104 2.54-2.465V2.465ZM2.553 1.97H23.48c.28 0 .506.217.506.489v.021l-10.61 10.301a.514.514 0 0 1-.718 0L2.045 2.48v-.02c0-.272.228-.489.508-.489ZM23.48 19.03H2.553a.505.505 0 0 1-.508-.497V5.268l9.177 8.908c.48.465 1.117.722 1.795.722a2.56 2.56 0 0 0 1.795-.722l9.174-8.907v13.264a.503.503 0 0 1-.506.497Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h26v21H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default EmailIconBlue
