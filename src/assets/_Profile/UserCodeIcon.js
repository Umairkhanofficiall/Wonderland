import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const UserCodeIcon = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={19}
    height={22}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#0B6FD1"
        d="M11.536 13.063H7.464C3.342 13.063 0 16.447 0 20.625 0 21.385.608 22 1.357 22h16.286c.75 0 1.357-.616 1.357-1.375 0-4.177-3.342-7.563-7.464-7.563Zm-9.458 6.874c.335-2.71 2.621-4.812 5.386-4.812h4.072c2.763 0 5.05 2.103 5.386 4.813H2.078ZM9.5 11c2.998 0 5.429-2.463 5.429-5.5S12.498 0 9.5 0 4.071 2.463 4.071 5.5c0 3.038 2.43 5.5 5.429 5.5Zm0-8.938c1.87 0 3.393 1.543 3.393 3.438 0 1.895-1.522 3.438-3.393 3.438-1.87 0-3.393-1.543-3.393-3.438 0-1.895 1.523-3.438 3.393-3.438Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h19v22H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)

export default UserCodeIcon

