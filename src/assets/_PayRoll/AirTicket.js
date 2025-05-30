import * as React from "react"
import Svg, { Path } from "react-native-svg"
const AirTicketIcon = (props) => (
  <Svg
    width={48}
    height={48}
    fill="none"
    {...props}
  >
    <Path
      fill="#F5F0FF"
      d="M0 24C0 10.745 10.745 0 24 0s24 10.745 24 24-10.745 24-24 24S0 37.255 0 24Z"
    />
    <Path
      stroke="#6E39CB"
      strokeLinejoin="round"
      strokeWidth={2.4}
      d="M37.334 19.839c-.09-2.056-.34-3.395-1.04-4.454a6.211 6.211 0 0 0-1.479-1.566c-1.555-1.152-3.75-1.152-8.138-1.152h-5.353c-4.388 0-6.582 0-8.138 1.152a6.211 6.211 0 0 0-1.479 1.566c-.7 1.059-.95 2.397-1.04 4.453-.014.351.289.62.62.62 1.848 0 3.346 1.586 3.346 3.542 0 1.956-1.498 3.542-3.346 3.542-.332 0-.634.268-.62.62.09 2.056.34 3.394 1.04 4.453.403.609.904 1.139 1.48 1.565 1.555 1.153 3.749 1.153 8.137 1.153h5.353c4.389 0 6.583 0 8.138-1.153a6.211 6.211 0 0 0 1.479-1.565c.7-1.059.95-2.398 1.04-4.454V19.84Z"
    />
    <Path
      stroke="#6E39CB"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.4}
      d="M25.334 24h5.333M20 29.333h10.667"
    />
  </Svg>
)
export default AirTicketIcon
