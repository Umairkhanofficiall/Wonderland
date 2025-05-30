import * as React from "react"
import Svg, { Path, Circle } from "react-native-svg"
const NotificationIcon = (props) => (
  <Svg
    width={28}
    height={26}
    fill="none"
    {...props}
  >
    <Path
      fill="#000"
      d="M18.36 18.615 21 21.097v1.21H0v-1.21l2.64-2.482V12.5c0-3.808 2.15-6.923 5.896-7.789v-.865C8.536 2.807 9.395 2 10.5 2c1.105 0 1.965.807 1.965 1.846v.865c3.745.866 5.894 4.039 5.894 7.789v6.115ZM10.5 26c-1.474 0-2.642-1.097-2.642-2.423h5.28c0 1.326-1.228 2.423-2.64 2.423h.001Z"
    />
    <Circle cx={20.5} cy={7.5} r={7} fill="#0B6FD1" stroke="#EAEAEA" />
  </Svg>
)


export default NotificationIcon
