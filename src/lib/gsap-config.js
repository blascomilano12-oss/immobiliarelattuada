import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

let isRegistered = false

export function registerGsapPlugins() {
  if (isRegistered) {
    return
  }

  gsap.registerPlugin(ScrollTrigger, SplitText)
  isRegistered = true
}

export { gsap, ScrollTrigger, SplitText }
