import React, {useId} from 'react'
import {CommunityIcon} from '@primer/octovisuals-react'

import styles from './AnimatedCommunityIcon.module.css'

type AnimatedCommunityIconProps = {
  /** Delay before the full sequence starts, in milliseconds. */
  animationDelay?: number
}

/**
 * Community Octovisual with custom animation. Adapted from primer/octovisuals#28.
 *
 * TODO: Replace this with import from Octovisual when it's ready.
 */
export function AnimatedCommunityIcon({animationDelay = 1200}: AnimatedCommunityIconProps) {
  const maskId = useId()
  const animationBegin = `${animationDelay}ms`
  const animationStyle: React.CSSProperties & {'--community-animation-delay': string} = {
    '--community-animation-delay': animationBegin,
  }

  const avatarOutline =
    'M41 21C40.9999 31.4933 32.4933 39.9999 22 40C11.5066 40 3.00011 31.4934 3 21C3 10.5065 11.5065 2 22 2C32.4934 2.00011 41 10.5066 41 21Z'
  // The avatar outline collapsed onto its centre, so interpolating from it scales the circle without scaling its stroke.
  const avatarOutlineCollapsed = 'M22 21C22 21 22 21 22 21C22 21 22 21 22 21C22 21 22 21 22 21C22 21 22 21 22 21Z'
  const globePaths = {
    outline:
      'M2 48C2 73.4051 22.5949 94 48 94C73.4051 94 94 73.4051 94 48C94 22.5949 73.4051 2 48 2C22.5949 2 2 22.5949 2 48',
    leftLongitude: 'M48 94C35.8116 81.8109 28.9785 65.2628 29.0001 47.9998C28.9772 30.7427 35.8147 14.1866 47.9979 2',
    rightLongitude: 'M48.0021 94C60.1853 81.8134 67.0228 65.2573 66.9999 48.0002C67.0215 30.7372 60.1884 14.1891 48 2',
    topHorizontal: 'M52 26L87 26',
    lowerHorizontal: 'M9.39026 71.1657H87.3903',
    equator: 'M2 48H94',
  }
  const easeOut = '0.258 1 0.488 1'
  const linear = '0 0 1 1'

  return (
    <>
      <CommunityIcon size={64} aria-hidden="true" className={styles.static} />
      <svg
        aria-hidden="true"
        focusable="false"
        width="64"
        height="64"
        viewBox="0 0 96 96"
        fill="none"
        className={styles.animated}
        style={animationStyle}
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="3" y="2" width="38" height="38" style={{maskType: 'alpha'}}>
            <path d={avatarOutline} fill="black" />
          </mask>
        </defs>

        <g className={styles.globe}>
          {/* Right longitude. Starts as the left outline, then spins across the globe. */}
          <path d={globePaths.rightLongitude} stroke="#96A199" strokeWidth="4" strokeLinecap="round">
            <animate
              attributeName="d"
              begin={animationBegin}
              dur="1.4s"
              fill="freeze"
              calcMode="spline"
              keyTimes="0;0.1768;0.4286;1"
              keySplines={`0.3333 0.4126 0.6667 0.7401;0.3333 0.4934 0.6667 0.8042;${easeOut}`}
              values="M48 94C22.6 94 2 73.4 2 48C2 22.6 22.6 2 48 2;M48 94C35.8116 81.8109 28.9785 65.2628 29.0001 47.9998C28.9772 30.7427 35.8147 14.1866 47.9979 2;M48.0016 94C54.0919 81.8128 57.5117 65.2587 57.4999 48.0001C57.5104 30.7386 54.095 14.1885 47.9995 2;M48.0021 94C60.1853 81.8134 67.0228 65.2573 66.9999 48.0002C67.0215 30.7372 60.1884 14.1891 48 2"
            />
          </path>

          {/* Left longitude. Enters from the left outline, then trims to its lower half. */}
          <path
            d={globePaths.leftLongitude}
            pathLength="1"
            stroke="#96A199"
            strokeWidth="4"
            strokeLinecap="round"
            className={styles.leftLongitude}
          >
            <set attributeName="visibility" to="hidden" begin="0s" dur={`${animationDelay + 247.6}ms`} />
            <animate
              attributeName="d"
              begin={animationBegin}
              dur="1.4s"
              fill="freeze"
              calcMode="spline"
              keyTimes="0;0.1768;0.4286;1"
              keySplines={`${linear};0.3333 0.4934 0.6667 0.8042;${easeOut}`}
              values="M48 94C22.6 94 2 73.4 2 48C2 22.6 22.6 2 48 2;M48 94C22.6 94 2 73.4 2 48C2 22.6 22.6 2 48 2;M48 94C32.5087 84.8582 22.2339 67.2971 22.2501 47.9999C22.2329 28.707 32.511 11.1399 47.9984 2;M48 94C35.8116 81.8109 28.9785 65.2628 29.0001 47.9998C28.9772 30.7427 35.8147 14.1866 47.9979 2"
            />
          </path>

          {/* Longitude that sweeps from the left to the right outline, then disappears. */}
          <path d={globePaths.leftLongitude} visibility="hidden" stroke="#96A199" strokeWidth="4" strokeLinecap="round">
            <set attributeName="visibility" to="visible" begin={animationBegin} dur="1.2s" />
            <animate
              attributeName="d"
              begin={animationBegin}
              dur="1.2s"
              calcMode="spline"
              keyTimes="0;0.2063;1"
              keySplines="0.3333 0.4126 0.6667 0.7401;0.3333 1 0.6667 1"
              values="M48 94C35.8116 81.8109 28.9785 65.2628 29.0001 47.9998C28.9772 30.7427 35.8147 14.1866 47.9979 2;M48.0021 94C60.1853 81.8134 67.0228 65.2573 66.9999 48.0002C67.0215 30.7372 60.1884 14.1891 48 2;M48 94C73.4 94 94 73.4 94 48C94 22.6 73.4 2 48 2"
            />
          </path>

          {/* Longitude that sweeps into the right outline and disappears first. */}
          <path
            d={globePaths.rightLongitude}
            visibility="hidden"
            stroke="#96A199"
            strokeWidth="4"
            strokeLinecap="round"
          >
            <set attributeName="visibility" to="visible" begin={animationBegin} dur="0.2476s" />
            <animate
              attributeName="d"
              begin={animationBegin}
              dur="0.2476s"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.3333 0.4126 0.6667 0.7401"
              values="M48.0021 94C60.1853 81.8134 67.0228 65.2573 66.9999 48.0002C67.0215 30.7372 60.1884 14.1891 48 2;M48 94C73.4 94 94 73.4 94 48C94 22.6 73.4 2 48 2"
            />
          </path>

          <path d={globePaths.topHorizontal} stroke="#96A199" strokeWidth="4" strokeLinecap="round">
            <animate
              attributeName="d"
              begin={animationBegin}
              dur="1.4s"
              fill="freeze"
              calcMode="spline"
              keyTimes="0;0.4286;1"
              keySplines={`${linear};${easeOut}`}
              values="M8.5 26L87 26;M8.5 26L87 26;M52 26L87 26"
            />
          </path>
          <path d={globePaths.lowerHorizontal} stroke="#96A199" strokeWidth="4" strokeLinecap="round" />
          <path d={globePaths.equator} stroke="#96A199" strokeWidth="4" strokeLinecap="round" />
          <path
            d={globePaths.outline}
            pathLength="1"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            className={styles.outline}
          />
        </g>

        <g className={styles.avatar}>
          <g mask={`url(#${maskId})`}>
            <g className={styles.person}>
              <path
                d="M14.9501 25.1813C19.7804 24.3802 24.7115 24.3948 29.537 25.2243C33.514 25.908 36.8038 28.587 38.3182 32.2321C38.7419 33.252 38.2588 34.4224 37.2391 34.8463C36.2193 35.2698 35.0487 34.787 34.6249 33.7672C33.6307 31.3743 31.4695 29.6154 28.8593 29.1667C24.4744 28.413 19.9936 28.3996 15.6044 29.1276L15.3798 29.1647C12.7007 29.6093 10.4688 31.3801 9.40027 33.8063C8.95493 34.8168 7.77519 35.2747 6.76453 34.8297C5.75399 34.3844 5.29513 33.2047 5.74011 32.194C7.34585 28.548 10.698 25.8876 14.7255 25.2194L14.9501 25.1813Z"
                fill="currentColor"
              />
              <rect x="16" y="9" width="12" height="12" rx="6" fill="#96A199" />
            </g>
          </g>
        </g>
        <path
          d={avatarOutline}
          opacity="0"
          stroke="currentColor"
          strokeWidth="4"
          strokeMiterlimit="10"
          strokeLinecap="round"
        >
          <animate
            attributeName="d"
            begin={animationBegin}
            dur="1.8s"
            fill="freeze"
            calcMode="spline"
            keyTimes="0;0.3333;1"
            keySplines={`${linear};${easeOut}`}
            values={`${avatarOutlineCollapsed};${avatarOutlineCollapsed};${avatarOutline}`}
          />
          <animate
            attributeName="opacity"
            begin={animationBegin}
            dur="1.8s"
            fill="freeze"
            keyTimes="0;0.3333;0.3367;1"
            values="0;0;1;1"
          />
        </path>
      </svg>
    </>
  )
}
