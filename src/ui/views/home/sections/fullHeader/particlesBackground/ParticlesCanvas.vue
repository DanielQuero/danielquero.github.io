<template lang="pug">
canvas(ref="canvas")
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Particle from '@/application/utils/Particle'

const canvas = ref<HTMLCanvasElement | null>(null)
let canvasContext: CanvasRenderingContext2D | null = null
const particles: Particle[] = []
const numberOfParticles = parseInt((window.innerWidth * window.innerHeight / 25000).toString()) + 10
let animationFrameId: number | null = null

const setupCanvas = () => {
  if (canvasContext) {
    canvasContext.canvas.width = window.innerWidth
    canvasContext.canvas.height = window.innerHeight
  }
}

const setupParticles = () => {
  for (let i = 0; i < numberOfParticles; i++) {
    particles.push(new Particle())
  }
}

const loop = () => {
  clearCanvas()
  updateParticles()
  renderParticles()
  animationFrameId = requestAnimationFrame(loop)
}

const clearCanvas = () => {
  if (canvasContext && canvas.value) {
    canvasContext.clearRect(0, 0, canvas.value.width, canvas.value.height)
  }
}

const updateParticles = () => {
  for (const particle of particles) {
    particle.update()
  }
}

const renderParticles = () => {
  if (canvasContext) {
    for (const particle of particles) {
      particle.draw(canvasContext)
      linkPoints(particle, particles)
    }
  }
}

const linkPoints = (point1: Particle, hubs: Particle[]) => {
  for (const hub of hubs) {
    const distance = Math.sqrt(Math.pow(hub.x - point1.x, 2) + Math.pow(hub.y - point1.y, 2))
    const opacity = 1 - distance / 200
    if (opacity > 0) {
      canvasContext!.lineWidth = 0.5
      canvasContext!.strokeStyle = `rgba(140, 140, 140, ${opacity})`
      canvasContext!.beginPath()
      canvasContext!.moveTo(point1.x, point1.y)
      canvasContext!.lineTo(hub.x, hub.y)
      canvasContext!.closePath()
      canvasContext!.stroke()
    }
  }
}

onMounted(() => {
  if (canvas.value) {
    canvasContext = canvas.value.getContext('2d')
    setupCanvas()
    setupParticles()
    loop()
  }
})

onUnmounted(() => {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
  }
})
</script>

<style lang="sass" scoped>
</style>
