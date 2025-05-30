import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const PasswordIcon = (props) => (
  <Svg
    width={23}
    height={30}
    fill="none"
    {...props}
  >
    <G fill="#878787" clipPath="url(#a)">
      <Path d="M21.806 12.511h-1.94v-4.45c0-4.442-3.752-8.057-8.366-8.057-4.615 0-8.365 3.617-8.365 8.063v4.444h-1.92C.55 12.511 0 13.02 0 13.66v13.444C0 28.702 1.362 30 3.022 30H20c1.66 0 3-1.299 3-2.896V13.66c0-.64-.529-1.149-1.194-1.149ZM5.54 8.067c0-3.168 2.673-5.745 5.96-5.745s5.96 2.575 5.96 5.74v4.45H5.54V8.066Zm15.054 19.037c0 .32-.262.58-.594.58H3.022c-.332 0-.616-.26-.616-.58V14.827h18.188v12.277Z" />
      <Path d="M11.5 24.728c.665 0 1.203-.519 1.203-1.159v-4.172c0-.64-.538-1.16-1.203-1.16s-1.203.52-1.203 1.16v4.172c0 .64.538 1.159 1.203 1.159Z" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h23v30H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default PasswordIcon
