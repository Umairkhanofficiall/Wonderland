import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"
const InventoryHeaderIcon = (props) => (
  <Svg
    width={29}
    height={27}
    fill="none"
    {...props}
  >
    <Rect width={29} height={27} fill="#fff" fillOpacity={0.25} rx={4} />
    <Path
      fill="#fff"
      fillRule="evenodd"
      d="M21.427 6.375v15.042a.594.594 0 0 1-.928.49l-1.976-1.349-1.867 1.34a.592.592 0 0 1-.737-.035l-1.419-1.24-1.419 1.24a.592.592 0 0 1-.737.036l-1.867-1.34-1.975 1.348a.593.593 0 0 1-.93-.49V6.375c0-.765.62-1.386 1.386-1.386h11.084c.765 0 1.385.621 1.385 1.386ZM11.333 12.51h6.334a.594.594 0 0 0 0-1.187h-6.334a.594.594 0 0 0 0 1.187Zm0-3.166h6.334a.594.594 0 0 0 0-1.188h-6.334a.594.594 0 0 0 0 1.188Zm0 6.333H14.5a.594.594 0 0 0 0-1.188h-3.167a.594.594 0 0 0 0 1.188Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default InventoryHeaderIcon
