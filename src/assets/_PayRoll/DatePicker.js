import * as React from "react"
import Svg, { G, Path } from "react-native-svg"
const DatePickerIcon = (props) => (
  <Svg
    width={18}
    height={20}
    fill="none"
    {...props}
  >
    <G stroke="#676879" strokeLinecap="round" strokeLinejoin="round">
      <Path strokeWidth={1.5} d="M14 1.667v1.666M4 1.667v1.666" />
      <Path
        strokeWidth={2}
        d="M8.997 10.833h.007m-.007 3.334h.007m3.322-3.334h.008m-6.667 0h.007m-.007 3.334h.007"
      />
      <Path
        strokeWidth={1.5}
        d="M1.917 6.667h14.167M1.083 10.203c0-3.631 0-5.447 1.044-6.575C3.17 2.5 4.85 2.5 8.209 2.5h1.583c3.359 0 5.038 0 6.081 1.128 1.044 1.128 1.044 2.944 1.044 6.575v.428c0 3.63 0 5.446-1.044 6.574-1.043 1.128-2.722 1.128-6.081 1.128H8.209c-3.36 0-5.039 0-6.082-1.128-1.043-1.128-1.043-2.943-1.043-6.574v-.428ZM1.5 6.667h15"
      />
    </G>
  </Svg>
)

export default DatePickerIcon
