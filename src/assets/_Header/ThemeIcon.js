import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const ThemeIcon = (props) => (
  <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#000"
        d="M12.098 23.625c5.602 0 10.447-3.99 11.504-9.488a1.118 1.118 0 0 0-.472-1.147 1.137 1.137 0 0 0-1.245-.008 7.805 7.805 0 0 1-4.268 1.26c-4.335 0-7.867-3.525-7.867-7.86 0-1.522.443-3 1.268-4.267.247-.383.24-.87-.008-1.245A1.118 1.118 0 0 0 9.863.397C4.365 1.455.375 6.3.375 11.902c0 6.466 5.258 11.723 11.723 11.723Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default ThemeIcon
