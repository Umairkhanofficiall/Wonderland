import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
const OrdersINAC = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={21}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#6A6A6A"
        fillRule="evenodd"
        d="M5.982 16.77c-1.08 0-1.964.892-1.964 1.984 0 1.091.884 1.984 1.964 1.984s1.963-.893 1.963-1.984c0-1.092-.883-1.985-1.963-1.985ZM.09.891v1.985h1.963l3.535 7.542L4.214 12.8c-.098.298-.196.695-.196.992 0 1.092.884 1.985 1.964 1.985h11.782v-1.985H6.373c-.098 0-.196-.099-.196-.198v-.1l.884-1.686h7.265c.786 0 1.375-.397 1.67-.993l3.534-6.45c.196-.198.196-.297.196-.496 0-.595-.393-.992-.982-.992H4.215L3.33.892H.09ZM15.8 16.77c-1.08 0-1.964.893-1.964 1.985 0 1.091.884 1.984 1.964 1.984s1.963-.893 1.963-1.984c0-1.092-.883-1.985-1.963-1.985Z"
        clipRule="evenodd"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M.09.892h19.637v19.846H.09z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default OrdersINAC
