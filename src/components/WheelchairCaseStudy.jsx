import { Cpu, Gauge, Radio } from 'lucide-react'
import glove from '../assets/wheelchair/glove.webp'
import receiver from '../assets/wheelchair/receiver.webp'
import front from '../assets/wheelchair/front-view.webp'
import CaseSequence from './CaseSequence'

const videoBase = `${import.meta.env.BASE_URL}images/`

const steps = [
  {
    name: 'Sense',
    icon: Gauge,
    title: 'Read the tilt',
    detail: 'An MPU-6050 on the glove measures hand tilt along two axes. The glove’s ESP32 reads those angles as steering input, and a flat hand maps to stop.',
    image: glove,
    alt: 'Glove fitted with a motion sensor, controller, and battery',
    caption: 'Wearable controller',
  },
  {
    name: 'Transmit',
    icon: Radio,
    title: 'Send the command',
    detail: 'I used ESP-NOW to send tilt data directly between the glove and the chair’s ESP32. The prototype can receive commands without a router or internet connection.',
    image: receiver,
    alt: 'Overhead view of the prototype chassis with the onboard electronics exposed',
    caption: 'Onboard electronics',
  },
  {
    name: 'Steer',
    icon: Cpu,
    title: 'Drive the wheels',
    detail: 'The receiver translates tilt into commands for the two motors through H-bridge drivers. It slows one drive wheel relative to the other to turn and stops both at neutral.',
    image: front,
    alt: 'Front of the wooden wheelchair prototype showing both drive wheels and the supporting casters',
    caption: 'Assembled prototype',
  },
]

export default function WheelchairCaseStudy() {
  return (
    <article id="project-wheelchair" className="project-chapter wheelchair-chapter" aria-labelledby="wheelchair-title">
      <header className="chapter-intro">
        <p className="chapter-meta">ABUAD · Final-year mechatronics project · 2026</p>
        <h3 id="wheelchair-title">Gesture-controlled wheelchair</h3>
        <p className="chapter-lede">
          I led the build of a prototype that steers with hand tilt. The goal was to explore a control interface
          for people who have difficulty gripping a joystick.
        </p>
      </header>
      <CaseSequence steps={steps} label="Walk through the wheelchair control system" />
      <figure className="wheelchair-video">
        <figcaption>
          <h4 id="wheelchair-video-title">Watch the prototype in action</h4>
          <p id="wheelchair-video-description">
            The clip starts with a close-up of the wearable controller, then shows the wheelchair prototype moving across the floor.
          </p>
          <span>1:02 · Silent demo</span>
        </figcaption>
        <video
          aria-labelledby="wheelchair-video-title"
          aria-describedby="wheelchair-video-description"
          controls
          playsInline
          preload="none"
          width="540"
          height="960"
          poster={videoBase + 'wheelchair-preview.webp'}
        >
          <source src={videoBase + 'wheelchair-demo.mp4'} type="video/mp4" />
          <a href={videoBase + 'wheelchair-demo.mp4'}>Open the wheelchair demo</a>
        </video>
      </figure>
      <div className="chapter-notes">
        <div>
          <h4>Why differential steering</h4>
          <p>Independent motor control lets the same two drive wheels handle forward motion, reversing, and turns. The difference in wheel speeds sets the turn.</p>
        </div>
        <div>
          <h4>What the prototype demonstrated</h4>
          <p>The prototype responded to forward and backward tilt, left and right turns, and a flat-hand stop command. I presented it at ABUAD as my final-year project.</p>
        </div>
      </div>
    </article>
  )
}
